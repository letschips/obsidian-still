// Regenerate the Traditional Chinese labels (`title.zh-TW` / `description.zh-TW`) of the Style Settings
// block from the Simplified ones (`.zh`), with OpenCC s2twp (Taiwan standard + Taiwan phrasing) and the
// same word overrides as the Crisp plugins. Style Settings matches `title.<language>` exactly, so a
// 繁體中文 Obsidian (zh-TW) would otherwise fall back to the English title.
// Usage: npm i --no-save opencc-js@1.0.5 && node scripts/zh-tw.mjs [theme.css]
import {readFileSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require = createRequire(import.meta.url);
let OpenCC;
try { OpenCC = require('opencc-js'); } catch { throw Error('Needs opencc-js: npm i --no-save opencc-js@1.0.5'); }
const {from, to} = require('opencc-js/preset');
const OVERRIDES = {
  复盘: '復盤', 番茄钟: '番茄鐘', 复选框: '核取方塊', 权限: '權限', 质量: '品質', 控制台: '主控台', 后台: '後台', 像素: '像素', 台: '台', 访问: '存取',
  未通过: '未通過', 校验通过: '校驗通過', 验签通过: '驗簽通過', 全局: '全域', 自定义: '自訂', 下划线: '底線', 全屏: '全螢幕', 标题栏: '標題列', 工具栏: '工具列',
  实时: '即時', 移动端: '行動端', 类型: '類型', 面板: '面板', 验证通过: '驗證通過', 反馈: '回饋', 设置文件: '設定檔', 连接线: '連接線', 发布: '發布', 平台: '平台',
  工作台: '工作台', 运营: '營運', 脚本: '腳本', 验签: '驗簽', 账号: '帳號', 账户: '帳戶', 十六进制: '十六進位', 二维码: '二維條碼', 克制: '克制', 制卡: '製卡',
  文档: '文檔'
};
const pairs = Object.entries(OVERRIDES).map(([k, v]) => `${k} ${v}`).join('|');
const convert = OpenCC.ConverterFactory([...from.cn, pairs], [...to.twp, Object.values(OVERRIDES).map((v) => `${v} ${v}`).join('|')]);
const file = process.argv[2] ?? new URL('../theme.css', import.meta.url);
const lines = readFileSync(file, 'utf8').split('\n').filter((l) => !/^\s+(title|description)\.zh-TW:/.test(l));
const out = [];
for (const line of lines) {
  out.push(line);
  const m = line.match(/^(\s+)(title|description)\.zh:(.*)$/);
  if (m) out.push(`${m[1]}${m[2]}.zh-TW:${convert(m[3])}`);
}
writeFileSync(file, out.join('\n'));
console.log(`${out.length - lines.length} zh-TW labels written`);
