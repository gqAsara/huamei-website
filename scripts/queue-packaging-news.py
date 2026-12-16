"""Validate daily editions or stage them in Sanity's authenticated document path."""
import argparse
import importlib.util
import json
import os
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("packaging_cron", ROOT / "api/packaging-news.py")
cloud = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cloud)
desk = cloud.desk


def read_queue(store, days):
    ids = [cloud.queue_id(day) for day in days]
    rows = store.query('*[_id in $ids]{_id,_type,date,title,summary,items,study}', ids=ids)
    return {row["_id"]: row for row in rows}


def check_edition(root, day, edition):
    if not isinstance(edition, dict) or edition.get("publishedAt") or bool(edition.get("study")) != (day.weekday() == 2):
        raise ValueError(f"Unexpected timestamp or study for {day}")
    issue = desk.reviewed_edition(edition, root, day, [])
    if issue["title"] != edition.get("title") or issue["summary"] != edition.get("summary"):
        raise ValueError(f"Check title and introduction for {day}")
    photo = desk.checked_photo(edition["items"][0].get("image"))
    if not (root / "public" / photo["url"].lstrip("/")).is_file():
        raise ValueError(f"Missing photo for {day}")
    return cloud.edition_document(issue, cloud.queue_id(day), cloud.QUEUE_TYPE)


def validate_queue(root, days, store=None, write=False):
    if write and store is None:
        raise ValueError("Cannot write without a configured store")
    history = desk.read_history(root, days[0])
    if store is not None:
        history += store.history(days[0])
    seen = {desk.question_key(q["title"]) for _, q in history if q.get("kind") == "question"}
    remote = read_queue(store, days) if store is not None else {}
    pending = []
    for day in days:
        key = cloud.queue_id(day)
        path = root / "content/news-drafts" / f"{day}.json"
        row = remote.get(key)
        if row is not None and row["_type"] != cloud.QUEUE_TYPE:
            raise ValueError(f"Conflicting private document for {day}")
        if store is not None and not write and row is None:
            raise ValueError(f"Missing private edition for {day}")
        if path.is_file():
            issue = check_edition(root, day, json.loads(path.read_text(encoding="utf-8")))
            if row is not None and check_edition(root, day, row) != issue:
                raise ValueError(f"Private edition differs for {day}. No changes made.")
        elif write or store is None:
            raise ValueError(f"Missing local draft for {day}")
        else:
            issue = check_edition(root, day, row)
        title = desk.question_key(issue["title"])
        if title in seen:
            raise ValueError(f"Duplicate title for {day}")
        seen.add(title)
        if row is None:
            pending.append(issue)
    if write and pending:
        if store.query('count(*[_id in $ids])', ids=["packagingNews-" + str(day) for day in days]):
            raise ValueError("The requested range contains an already public edition")
        store.request(store.base + "/mutate/" + store.dataset + "?visibility=sync&returnIds=true",
                      {"mutations": [{"createIfNotExists": doc} for doc in pending]})
        # Detect any concurrent insertions without replacing anyone else's work.
        validate_queue(root, days, store)
    return len(pending)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--start", type=date.fromisoformat, required=True, help="First Shanghai calendar date")
    parser.add_argument("--days", type=int, default=1, choices=range(1, 32), metavar="1-31")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--verify", action="store_true", help="Read and validate the private queue")
    mode.add_argument("--write", action="store_true", help="Create missing private entries and read them back")
    args = parser.parse_args()
    days = [args.start + timedelta(days=n) for n in range(args.days)]
    store = cloud.Store(os.environ) if args.verify or args.write else None
    count = validate_queue(ROOT, days, store, args.write)
    action = "local drafts" if store is None else "private entries"
    print(f"Validated {len(days)} {action}, {days[0]} through {days[-1]}.")
    if args.write:
        print(f"Staged {count} missing entries. No public documents written.")


if __name__ == "__main__":
    main()
