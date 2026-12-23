import test from 'node:test';
import assert from 'node:assert/strict';
import { translate, commandName } from '../UILanguage/translate.mjs';
import { commands } from '../UILanguage/zh-CN.mjs';

test('translates interface labels without changing surrounding whitespace or shortcut hints', () => {
  assert.equal(translate('  Search (Ctrl-Shift-f)  '), '  搜索 (Ctrl-Shift-f)  ');
  assert.equal(translate('Open page (Cmd-k)'), '打开页面 (Cmd-k)');
  assert.equal(translate('Shown as: Left sidebar. Change placement'), '当前位置为左侧栏，点击更改');
  assert.equal(translate('Match case'), '区分大小写');
});

test('keeps variable counts and accent color values', () => {
  assert.equal(translate('34 options'), '34 项设置');
  assert.equal(translate('Errors 0'), '错误 0');
  assert.equal(translate('Theme default (#0059b8)'), '主题默认值 (#0059b8)');
  assert.equal(translate('sync progress: 98%'), '同步进度 98%');
});

test('does not run broad substitutions on custom names and snippets', () => {
  for (const value of ['Notes/Search', 'My Page', 'name', 'toString', '__proto__', 'console.log("Data")']) {
    assert.equal(translate(value), value);
  }
});

test('only looks up command titles in command contexts', () => {
  assert.equal(Object.keys(commands).length, 170);
  assert.equal(translate('Page: Rename'), 'Page: Rename');
  assert.equal(translate('Page: Rename', true), '页面 · 重命名');
  assert.equal(commandName('Theme: Toggle Light/Dark'), '主题 · 切换浅色和深色');
  assert.equal(commandName('My custom command'), null);
});
