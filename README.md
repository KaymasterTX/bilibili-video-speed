# Video Speed Controller · B 站兼容版

**[下载最新版本](https://github.com/KaymasterTX/bilibili-video-speed/releases/latest)** · 在 Assets 里选择 `bilibili-video-speed-v0.11.3.zip`，解压后加载直接含 `manifest.json` 的文件夹。请先暂停其他倍速扩展，避免重复处理快捷键。

在 B 站交替使用网页倍速菜单和扩展快捷键时，让最近一次主动选择的速度生效。对暂停、继续播放和拖动进度条这几种操作作了区分，避免把播放器自动回调当成用户重新选速。

本项目是 [Ilya Grigorik 的 Video Speed Controller](https://github.com/igrigorik/videospeed) 0.11.2 的独立修改版。当前为 0.11.3（B 站修订 2）。与原作者及哔哩哔哩均无隶属关系。

## 安装与试用

1. 使用支持 Manifest V3 的桌面浏览器，Chrome 版本至少为 111。先暂停原版和其他修改倍速的扩展。
2. 在扩展管理页开启开发者模式，选择“加载已解压的扩展程序”，打开含 `manifest.json` 的目录。刷新视频页。
3. 先用网页菜单选择 1.5 倍速，再暂停、继续和拖动进度条。检查播放速度是否保持。随后按 S 减速、D 加速，再从菜单改回 1 倍速。
4. 在扩展选项里查看和修改快捷键。卸载此版后可重新启用原版。

首次安装默认记忆速度。按 M 标记，按 J 跳回标记。就地升级时，旧版完整默认键位自动修复。如果手动改过快捷键，请在 Settings → Shortcuts 里检查是否有重复按键。若网页本身也使用这些键，可另行改键。

本仓库提供可直接加载的浏览器文件。站点适配逻辑位于 `inject.js`，可搜索 `handleBilibiliPlayerInput` 定位。网页结构变化后可能需要更新选择器。 在源码根目录用 Node.js 24 运行 `node --test --test-isolation=none tests/settings.test.cjs`，可离线验证默认配置和升级处理。

## 页面访问与上游许可

上游设计会在许多 HTTP、HTTPS 页面及获准访问的本地文件中加载播放控制脚本。建议在浏览器的扩展详情里把网站访问范围限制到需要的站点。本地文件访问可以保持关闭。偏好通过浏览器的同步存储保存，可能随登录账户同步。

原版代码、图标及相关文件保留 Ilya Grigorik 的版权和 [MIT 许可原文](LICENSE.upstream)。使用纯上游版本可直接前往原项目。下面的附加授权只适用于 KaymasterTX 新增且有权授权的部分，不缩减上游授予的权利。

## 署名分享与商业授权

欢迎署名分享原版及非商业修改版。请注明 [KaymasterTX](https://github.com/KaymasterTX) 和[项目出处](https://github.com/KaymasterTX/bilibili-video-speed)，保留许可及版权声明，并说明所做修改。**商业使用须事先取得明确书面授权。**

详见[使用许可](LICENSE)。以上条件只适用于作者有权授权的部分。第三方组件及上游贡献保留各自许可。
