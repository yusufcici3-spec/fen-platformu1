/** API tarafından allowlist ile temizlenmiş HTML güvenli biçimde render edilir.
 * Entity decode yapılmaz: &lt;script&gt; gibi saklanmış metinler aktif HTML'e çevrilmemelidir.
 */
export function decodeStoredHtml(value: string): string {
  return value;
}
