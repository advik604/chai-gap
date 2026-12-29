let memory;
export function anonId() {
  try {
    let id = localStorage.getItem('chai-id');
    if (!id) localStorage.setItem('chai-id', (id = crypto.randomUUID()));
    return id;
  } catch {
    return (memory ||= crypto.randomUUID());
  }
}
