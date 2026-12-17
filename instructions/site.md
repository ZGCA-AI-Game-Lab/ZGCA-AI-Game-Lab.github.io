# 网站内容维护

本地使用 Hugo Extended 0.158.0。仓库根目录执行 `hugo server --baseURL http://localhost:1313/`，部署时使用 Pages 工作流传入的站点地址。

- 首页与教学内容在 `data/lab.yaml`。B站和小红书填入 url 后会替换作品入口。合作伙伴的 icon 对应 `static/icons/` 中的文件名，format 默认为 png。新增标志来自 [游卡](https://www.yokagames.com/wp-content/themes/yokaverse/img/logo2.png)、[米哈游](https://www.mihoyo.com/_nuxt/img/mihoyo-logo.fc3399a.png) 和 [鹰角](https://web-ipv6.hycdn.cn/hypergryph/official/assets/img/logo.a085fd.svg) 官网。
- 课件放在 `static/courses/`，在对应课程的 slides 或 work 中添加条目，例如 `- {zh: 第一讲, en: Week 1, url: courses/week1.pdf}`。也可以使用完整的外部网址。
- 已录用论文放在 `content/publications/`，每篇使用同名的 .md 和 .en.md 文件。按 weight 升序排列。announced 取自课题组录用新闻日期，未知时省略。正文是基于题目的简介，发布前请作者核对。旧版在审稿保存在本目录 preprints 文件中。
- 游戏目录来自 [智游镜](https://gallery.liruochen.cn/games.json)，保存在 `data/games.json`。新增作品时补充 category 字段，p 为休闲益智，a 为动作街机，s 为策略模拟，r 为剧情互动。封面路径相对展厅根目录，游戏网址末尾不带斜杠。
- 成员和招募信息沿用 content 下的 people 和 contact 文件。旧新闻和项目保留原路径。
