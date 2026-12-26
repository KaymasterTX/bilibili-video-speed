# Video Speed Controller · B 站兼容版 0.11.3

请先暂停其他倍速扩展，避免重复处理快捷键。

使用 Chrome 111+。将 ZIP 解压到可长期保留的目录，在 `chrome://extensions` 开启「开发者模式」，点击「加载已解压的扩展程序」，选择直接含 `manifest.json` 的文件夹，再刷新目标页面。

在 B 站播放视频，从菜单选择 1.5 倍速，暂停后继续播放或拖动进度条，检查速度是否保持。S 减速、D 加速、R 恢复 1 倍，M 标记，J 跳回标记。默认记忆速度。已有自定义键位的用户可在 Settings → Shortcuts 检查重复按键。扩展也可在其他站点运行，建议把网站访问范围限制到需要的站点。设置可能通过浏览器账户同步。页面结构变化时兼容性可能受影响。

本版基于 Ilya Grigorik 的 Video Speed Controller 0.11.2 独立修改。上游许可见 `LICENSE.upstream`，本版新增内容的授权见 `LICENSE`。
