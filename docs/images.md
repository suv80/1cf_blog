# 博客图片规范

Cloudflare Workers 静态资源请求免费且不限量，但免费套餐仍有每个版本 20,000 个静态文件、单文件 25 MiB 的限制。图片应该尽量让浏览器少下载，并避免把同一张图以多个尺寸重复保存。

## 放置与格式

- 将正文图片放在 `source/images/posts/`，不要放在主题目录。
- 优先使用 WebP；照片最长边建议 1600px，质量 75–82。封面可放宽到 1920px。
- 每张图片控制在 300–500 KB 内；超过 1 MB 的图片应先压缩。单文件不得超过 25 MiB。
- 文件名一经发布不要覆盖；内容有修改时新建文件名，例如 `radovljica-cafe-v2.webp`。这使一年期浏览器缓存安全有效。

## 文章写法

Markdown 图片会自动获得 `loading="lazy"` 和异步解码，位于首屏之外的图片不会在打开文章时立即下载。

```md
![雾中的咖啡馆](/images/posts/radovljica-cafe.webp)
```

对于文章首图，为避免版面跳动，建议使用带尺寸的 HTML；首图可显式改为 `loading="eager" fetchpriority="high"`。

```html
<img src="/images/posts/radovljica-cafe.webp" alt="雾中的咖啡馆"
     width="1600" height="1067" loading="eager" fetchpriority="high">
```

不要在每篇文章重复嵌入同一张大图，也不要使用 Cloudflare 的按请求实时图片缩放服务；前者增加访客下载量，后者不适合此项目的免费额度目标。
