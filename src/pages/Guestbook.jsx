import { useState, useRef, forwardRef } from 'react';
const CustomInput = forwardRef((props, ref) => <input ref={ref} {...props} />);
const empty = { name: '', topic: 'Feedback', reply: 'Email', message: '', copy: false };
export default function Guestbook() {
  const [form, setForm] = useState(empty);
  const [list, setList] = useState([]); // not saved anywhere, as required
  const nameRef = useRef(null);
  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };
  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;
    setList([{ ...form, t: new Date().toLocaleDateString() }, ...list]);
    alert(`Thank you, ${form.name}! Your ${form.topic} was received.`);
    setForm(empty);
  };
  return (
    <section><h2>Guestbook &amp; Survey</h2>
      <form className="panel gb" onSubmit={onSubmit}>
        <button type="button" className="btn o" onClick={() => nameRef.current.focus()}>Focus name field</button>
        <CustomInput ref={nameRef} name="name" value={form.name} onChange={onChange} placeholder="Your name" maxLength={40} aria-label="Your name" />
        <select name="topic" value={form.topic} onChange={onChange} aria-label="Topic">
          <option>Feedback</option><option>Internship / OJT</option><option>Collaboration</option>
        </select>
        <div className="row">Reply by:
          {['Email', 'LinkedIn'].map((r) => (
            <label key={r}><input type="radio" name="reply" value={r} checked={form.reply === r} onChange={onChange} /> {r}</label>
          ))}
        </div>
        <textarea name="message" value={form.message} onChange={onChange} placeholder="Leave a message" maxLength={240} rows={3} aria-label="Message" />
        <label className="row"><input type="checkbox" name="copy" checked={form.copy} onChange={onChange} /> Send me a copy of your resume</label>
        <button className="btn" type="submit">Sign guestbook</button>
      </form>
      <div className="grid sp">
        {list.length === 0 && <p className="muted">No messages yet. Be the first to sign.</p>}
        {list.map((x, k) => <div className="panel" key={k}><h4>{x.name}</h4><p>{x.message}</p><small>{x.topic} • reply via {x.reply} • {x.t}</small></div>)}
      </div>
      <p className="hint">Messages are not saved. They disappear when you refresh.</p>
    </section>
  );
}
