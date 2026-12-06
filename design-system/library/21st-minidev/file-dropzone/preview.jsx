import FileDropzone from './Component';
export default function Preview() {
  const upload = (file, onProgress) => new Promise((res, rej) => {
    let p = 0; const t = setInterval(() => { p += 0.12; onProgress(Math.min(p, 1)); if (p >= 1) { clearInterval(t); /fail/i.test(file.name) ? rej(new Error('Upload failed')) : res(); } }, 150);
  });
  return <div className="w-full max-w-md"><FileDropzone accept="image/*,.pdf,.xlsx,.csv" maxSize={10 * 1024 * 1024} upload={upload} label="Drop a vendor price file or photos" /></div>;
}
