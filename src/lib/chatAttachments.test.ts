import { describe, it, expect } from 'vitest';
import { chatAttachmentPath } from './chatAttachments';

describe('private chat attachment paths', () => {
  const origin = 'https://storage.example.test';
  it('supports stored paths and existing links to the private chat bucket', () => {
    expect(chatAttachmentPath('staff/chat/general/receipt.pdf', origin)).toBe('staff/chat/general/receipt.pdf');
    expect(chatAttachmentPath(`${origin}/storage/v1/object/public/chat-attachments/chat/general/receipt.pdf`, origin)).toBe('chat/general/receipt.pdf');
  });
  it('does not resolve another service or bucket as a chat attachment', () => {
    expect(chatAttachmentPath('https://other.example.test/storage/v1/object/public/chat-attachments/a.pdf', origin)).toBeNull();
    expect(chatAttachmentPath(`${origin}/storage/v1/object/public/avatars/a.png`, origin)).toBeNull();
  });
  it('rejects path traversal and malformed paths', () => {
    expect(chatAttachmentPath('../receipt.pdf', origin)).toBeNull();
    expect(chatAttachmentPath('/receipt.pdf', origin)).toBeNull();
    expect(chatAttachmentPath('staff//receipt.pdf', origin)).toBeNull();
  });
});