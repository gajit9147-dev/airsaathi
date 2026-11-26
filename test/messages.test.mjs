import test from 'node:test';import assert from 'node:assert/strict';
import {messages} from './compiled/messages.mjs';
test('Hindi and English dictionary keys match',()=>assert.deepEqual(Object.keys(messages.en).sort(),Object.keys(messages.hi).sort()));
test('all Hindi dictionary entries have Devanagari text',()=>{for(const [key,value] of Object.entries(messages.hi))assert(/[\u0900-\u097f]/u.test(value),key)});
test('no translation value is empty',()=>{for(const lang of Object.values(messages))for(const value of Object.values(lang))assert(value.trim().length>0)});
