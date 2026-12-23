import { commands, labels } from './zh-CN.mjs';

const counts = {
  options: '项设置', modified: '项已修改', result: '条结果', results: '条结果',
  library: '个扩展库', libraries: '个扩展库', repository: '个仓库',
  repositories: '个仓库', problems: '个问题', problem: '个问题',
  pages: '个页面', tasks: '项任务', commands: '条命令', bindings: '个快捷键',
};
const get = (table, key) => Object.hasOwn(table, key) ? table[key] : null;
export const commandName = key => get(commands, key);

function lookup(key) {
  const literal = get(labels, key);
  if (literal) return literal;
  let m = key.match(/^(.+?)( \((?:Ctrl|Alt|Shift|Cmd|Meta|⌘)[^)]*\))$/);
  if (m && get(labels, m[1])) return labels[m[1]] + m[2];
  m = key.match(/^Shown as: (.+)\. Change placement$/);
  if (m && get(labels, m[1])) return '当前位置为' + labels[m[1]] + '，点击更改';
  m = key.match(/^(\d+) ([a-z]+)$/);
  if (m && get(counts, m[2])) return m[1] + ' ' + counts[m[2]];
  m = key.match(/^(.+) (\d+)$/);
  if (m && get(labels, m[1])) return labels[m[1]] + ' ' + m[2];
  m = key.match(/^sync progress: (\d+%)$/i);
  if (m) return '同步进度 ' + m[1];
  m = key.match(/^Theme default (\(.+\))$/);
  if (m) return '主题默认值 ' + m[1];
  m = key.match(/^Default \((.+), suggested by (.+)\)$/);
  if (m) return '默认（' + m[2] + ' 推荐 ' + m[1] + '）';
  m = key.match(/^\+(\d+) this month$/);
  if (m) return '本月新增 ' + m[1];
  m = key.match(/^([\d.]+ [KMGT]?B) total$/);
  if (m) return '共 ' + m[1];
  m = key.match(/^Record a new binding for (.+)$/);
  if (m) return '设置快捷键 · ' + (commandName(m[1]) || m[1]);
  return null;
}

export function translate(text, shortcut = false) {
  const key = text.trim();
  const localized = (shortcut && commandName(key)) || lookup(key);
  return localized ? text.replace(key, () => localized) : text;
}
