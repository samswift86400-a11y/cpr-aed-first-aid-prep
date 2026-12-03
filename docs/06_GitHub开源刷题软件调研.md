# GitHub 开源急救 / 考试刷题软件调研

> 检索日期：2026-12-03；方式：GitHub 公开仓库搜索接口（按星标降序）。

## 调研报告要点

GitHub 开源急救 / 考试刷题软件调研报告
用途：为 2026-12-10 CPR+AED 急救考证找可安装、可刷题、可判分的开源软件（小程序 / App / 桌面 / Web）。
检索日期：2026-12-03　检索方式：GitHub 公开仓库搜索接口（按星标降序），关键词覆盖 first aid / CPR / AED / BLS / EMT / emergency / medical / nursing / safety / quiz / exam / question bank / driving test / wechat miniprogram。
一、核心结论（先看这条）
GitHub 上没有现成、成熟、带中文题库的急救（CPR/AED/BLS/EMT）或医疗、安全、防护方向开源刷题 App / 微信小程序。
直接命中 CPR / first aid / AED 的仓库，绝大多数是 0 星空壳、机构营销展示站或个人演示，没有可用题库和判分界面，不能直接安装刷题。
真正有星标、能二次落地的，是通用「在线考试 / 题库 / 测验」开源框架；需要把本地已经整理好的 CPR 题库导入进去，才能变成自己的刷题软件。
市面成品（First Aid at Work Prep、Red Cross First Aid Exam Prep、BLS Practice Test、EMT-B Practice Test 等）均为闭源、付费订阅、英文题目，标准来自英美加红十字/AHA，与国内红十字考核口径不一致，不算开源，本次不推荐。
时间紧（12 月 10 日考证）的情况下，最稳妥的仍是：本地闭卷卷 + 答案解析背诵，配合官方中文在线平台做随堂测；开源框架作为长期搭建团队培训系统的备选。
二、可落地的开源项目清单（通用框架，可套急救题库）
三、官方免费中文平台（非开源，但最贴合本次考证）
救在身边·应急救护服务平台：https://crcntc.org.cn 　PC 官网 + 微信服务号「救在身边应急救护服务平台」；含 CPR+AED、红十字救护员两类课程，视频随堂考试通过后解锁下一课程，权威规范。
人人急救（福建省红十字现场救护培训中心）：www.fjhszpx.com 　网页 / App / 公众号；线上理论学习考试 + 线下实操考核，题目为中文红十字口径。
四、按你的情况怎么选
临考（距 12-10 最近）：直接背本地闭卷卷与答案解析，晚上用官方「救在身边」服务号看视频、做随堂测，不折腾部署。
想要「装个软件就能刷」：优先看 kcna_cert_demo_quiz（纯前端 Web，把 CPR 判断 / 单选填进题库数组即可）；手机上用 star-exam-companion 这类 PWA 加到桌面。
长期做团队 / 多人培训：选 imranbru99 那套 Laravel 题库系统或 FOSSEE/online_test，配 REST API 接 H5 / 小程序；本地已有题库数据可直接迁移。
想自动出题：用 lynote-ai/ai-tutor 把 CPR 文档转成练习题，再人工核对答案与考点。
五、可靠性与注意事项
以上星标、语言、许可均为 2026-12-03 GitHub 接口检索快照；克隆 / 部署前务必看最近提交时间、Issue 与 README，确认仍可运行。
开源框架默认不含中文急救题库，必须把本地 CPR 题目导入；急救参数以红十字标准为准（按压深度 5–6cm、频率 100–120 次/分、30:2 等），不要套用外文题库数值。
开源协议需核对：AGPL-3.0 有强 copyleft，二次开发或对外提供服务前要遵守；未标注许可的仓库默认保留版权，商用前先联系作者确认。
开源刷题软件不能替代线下实操训练；CPR 按压姿势、AED 贴片位置与除颤流程仍以现场导师手把手纠正为准。
项目 / 仓库 | 星标 | 技术栈 / 形态 | 许可 | 主要功能 | 适配点评
nosadaniel/kcna_cert_demo_quiz
github.com/nosadaniel/kcna_cert_demo_quiz | 16 | JavaScript 纯前端 Web 页 | MIT | 可配置题库分布、考试时长、及格线百分比；GitHub Pages 可直接跑。 | 最接近「驾照式」刷题网页：纯前端、改题库数组即可，最容易上手。
TanzirulIslam22/ExamFlow
github.com/TanzirulIslam22/ExamFlow | 0 | JavaScript Web 平台 | MIT | 题库、定时考试、自动判分、成绩分析；有在线 Demo（Vercel）。 | B2B 考试平台形态，功能完整但星标低，部署前需看提交记录。
Priyansu88/QuizMaster-Smart-Online-Exam-System
github.com/Priyansu88/QuizMaster-Smart-Online-Exam-System | 1 | HTML Web | 未标注 | 题库管理、定时测验、全屏 / 切屏检测、截图拦截、成绩分析。 | 偏防作弊监考；许可未写明，二次开发前需补查。
imranbru99/smart-online-exam-system-question-bank-quiz-simulator
github.com/imranbru99/smart-online-exam-system-question-bank-quiz-simulator | 0 | Laravel + MySQL（Blade） | MIT | 定时模考模拟、自动判分、MCQ 自测、可打印试卷、完整 REST API 供移动端对接。 | 服务端功能最全，适合后续做 H5 / 小程序后端；需 PHP+MySQL 环境。
FOSSEE/online_test
github.com/FOSSEE/online_test | 313 | JavaScript Web 服务端 | 其他（未明确） | 机构级在线测验 / 考试应用（Yaksh），主页 yaksh.fossee.in。 | 成熟度最高，但部署偏重，适合单位长期培训，不适合临考速成。
Ebazhanov/linkedin-skill-assessments-quizzes
github.com/Ebazhanov/linkedin-skill-assessments-quizzes | 28899 | Python 静态题库站 | AGPL-3.0 | 海量题库 + 答案参考，GitHub Pages 浏览。 | 不是可安装考试 App；价值在题库组织与静态页面形式。注意 AGPL 强 copyleft。
stiltet/star-exam-companion
github.com/stiltet/star-exam-companion | 个人小项目 | PWA（可装到手机桌面） | 未确认 | 离线可用、手机优先；语音测验、练习题、完整模考、学习页。 | 形态最接近手机端刷题；个人项目，活跃度需自行核对。
garnetlyx/ai-quiz
github.com/garnetlyx/ai-quiz | 2 | TypeScript；React Native/Expo + Fastify + PostgreSQL | MIT | 按描述 AI 生成练习题，逐选项解析；可打包手机 App。 | 手机端跨端方案；需自备大模型 API Key，部署成本较高。
lynote-ai/ai-tutor
github.com/lynote-ai/ai-tutor | 204 | Python 自托管 | MIT | 把笔记 / PDF / 讲稿转章节学习路径并生成测验，只引用原文作答。 | 可把本地 CPR 文档喂进去自动生成练习题；偏学习助手而非考试软件。
r4x2t7/softkao-trainer
github.com/r4x2t7/softkao-trainer | 1 | HTML / Android 刷题结构 | MIT | 离线优先刷题、错题分析、题库由 GitHub 仓库托管更新。 | 原为软考题库；「本地题库 + 安卓刷题 + 错题本」结构可直接复用改造。

## 项目清单（可落地通用框架）

```
GitHub 开源急救 / 考试刷题软件调研清单（2026-12-03）

【nosadaniel/kcna_cert_demo_quiz】
链接：github.com/nosadaniel/kcna_cert_demo_quiz
星标：16　技术栈：JavaScript 纯前端 Web 页　许可：MIT
功能：可配置题库分布、考试时长、及格线百分比；GitHub Pages 可直接跑。
点评：最接近「驾照式」刷题网页：纯前端、改题库数组即可，最容易上手。

【TanzirulIslam22/ExamFlow】
链接：github.com/TanzirulIslam22/ExamFlow
星标：0　技术栈：JavaScript Web 平台　许可：MIT
功能：题库、定时考试、自动判分、成绩分析；有在线 Demo（Vercel）。
点评：B2B 考试平台形态，功能完整但星标低，部署前需看提交记录。

【Priyansu88/QuizMaster-Smart-Online-Exam-System】
链接：github.com/Priyansu88/QuizMaster-Smart-Online-Exam-System
星标：1　技术栈：HTML Web　许可：未标注
功能：题库管理、定时测验、全屏 / 切屏检测、截图拦截、成绩分析。
点评：偏防作弊监考；许可未写明，二次开发前需补查。

【imranbru99/smart-online-exam-system-question-bank-quiz-simulator】
链接：github.com/imranbru99/smart-online-exam-system-question-bank-quiz-simulator
星标：0　技术栈：Laravel + MySQL（Blade）　许可：MIT
功能：定时模考模拟、自动判分、MCQ 自测、可打印试卷、完整 REST API 供移动端对接。
点评：服务端功能最全，适合后续做 H5 / 小程序后端；需 PHP+MySQL 环境。

【FOSSEE/online_test】
链接：github.com/FOSSEE/online_test
星标：313　技术栈：JavaScript Web 服务端　许可：其他（未明确）
功能：机构级在线测验 / 考试应用（Yaksh），主页 yaksh.fossee.in。
点评：成熟度最高，但部署偏重，适合单位长期培训，不适合临考速成。

【Ebazhanov/linkedin-skill-assessments-quizzes】
链接：github.com/Ebazhanov/linkedin-skill-assessments-quizzes
星标：28899　技术栈：Python 静态题库站　许可：AGPL-3.0
功能：海量题库 + 答案参考，GitHub Pages 浏览。
点评：不是可安装考试 App；价值在题库组织与静态页面形式。注意 AGPL 强 copyleft。

【stiltet/star-exam-companion】
链接：github.com/stiltet/star-exam-companion
星标：个人小项目　技术栈：PWA（可装到手机桌面）　许可：未确认
功能：离线可用、手机优先；语音测验、练习题、完整模考、学习页。
点评：形态最接近手机端刷题；个人项目，活跃度需自行核对。

【garnetlyx/ai-quiz】
链接：github.com/garnetlyx/ai-quiz
星标：2　技术栈：TypeScript；React Native/Expo + Fastify + PostgreSQL　许可：MIT
功能：按描述 AI 生成练习题，逐选项解析；可打包手机 App。
点评：手机端跨端方案；需自备大模型 API Key，部署成本较高。

【lynote-ai/ai-tutor】
链接：github.com/lynote-ai/ai-tutor
星标：204　技术栈：Python 自托管　许可：MIT
功能：把笔记 / PDF / 讲稿转章节学习路径并生成测验，只引用原文作答。
点评：可把本地 CPR 文档喂进去自动生成练习题；偏学习助手而非考试软件。

【r4x2t7/softkao-trainer】
链接：github.com/r4x2t7/softkao-trainer
星标：1　技术栈：HTML / Android 刷题结构　许可：MIT
功能：离线优先刷题、错题分析、题库由 GitHub 仓库托管更新。
点评：原为软考题库；「本地题库 + 安卓刷题 + 错题本」结构可直接复用改造。

官方中文平台：
- 救在身边·应急救护服务平台 https://crcntc.org.cn
- 人人急救 www.fjhszpx.com
```
