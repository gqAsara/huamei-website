import { defineField, defineType } from "sanity";

export const companyUpdate = defineType({
  name: "companyUpdate",
  title: "Company update · 公司动态",
  type: "document",
  fields: [
    defineField({
      name: "date", title: "展示日期（上海时间）", type: "date",
      description: "发布后，从所选日期起在公司动态页展示。最新一条也会出现在首页。",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title", title: "英文标题", type: "string",
      validation: (rule) => rule.required().max(110),
    }),
    defineField({
      name: "slug", title: "链接标识", type: "slug",
      description: "从英文标题生成。发布后请保留原标识，以免已分享的链接失效。",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required().custom((value) =>
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value?.current ?? "") || "请使用小写英文字母、数字和短横线。"),
    }),
    defineField({
      name: "summary", title: "首页英文摘要", type: "text", rows: 3,
      validation: (rule) => rule.required().max(240),
    }),
    defineField({
      name: "body", title: "英文正文（可选）", type: "text", rows: 8,
      description: "摘要会显示在正文上方，正文不需要重复摘要。",
    }),
    defineField({
      name: "photo", title: "现场照片（可选）", type: "image",
      fields: [defineField({
        name: "alt", title: "英文图片说明", type: "string",
        validation: (rule) => rule.required(),
      })],
    }),
  ],
  preview: { select: { title: "title", subtitle: "date", media: "photo" } },
});
