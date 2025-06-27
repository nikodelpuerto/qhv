const e = React.createElement;
const { useState, useEffect } = React;

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('token', data.token);
      onLogin(data.user);
    } else {
      alert(data.error);
    }
  };

  return e('div', { className: 'p-4' },
    e('h1', { className: 'text-2xl mb-4' }, 'Ingresar'),
    e('input', { className: 'border p-2 mb-2 w-full', placeholder:'Email', value: email, onChange: e => setEmail(e.target.value) }),
    e('input', { className: 'border p-2 mb-2 w-full', type:'password', placeholder:'Password', value: password, onChange: e => setPassword(e.target.value) }),
    e('button', { className: 'bg-blue-600 text-white px-4 py-2', onClick: submit }, 'Entrar')
  );
}

function Register({ onRegister }) {
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'visitante', interests:'', location:'', contact:'' });

  const submit = async () => {
    const payload = { ...form, interests: form.interests.split(',').map(s=>s.trim()) };
    const res = await fetch('/api/auth/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (data._id) {
      onRegister();
    } else {
      alert(data.error);
    }
  };

  return e('div', { className: 'p-4' },
    e('h1', { className: 'text-2xl mb-4' }, 'Registro'),
    ['name','email','password','location','contact'].map(key =>
      e('input', {key, className:'border p-2 mb-2 w-full', type:key==='password'?'password':'text', placeholder:key, value:form[key], onChange:e=>setForm({...form,[key]:e.target.value})})
    ),
    e('select', { className:'border p-2 mb-2 w-full', value:form.role, onChange:e=>setForm({...form, role:e.target.value}) },
      e('option', {value:'visitante'}, 'Visitante'),
      e('option', {value:'habitante'}, 'Habitante')
    ),
    e('input', { className:'border p-2 mb-2 w-full', placeholder:'intereses (coma separada)', value:form.interests, onChange:e=>setForm({...form, interests:e.target.value}) }),
    e('button', { className:'bg-green-600 text-white px-4 py-2', onClick: submit }, 'Crear cuenta')
  );
}

function Home({ user }) {
  const [matches, setMatches] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    fetch('/api/users/match', { headers: { Authorization:`Bearer ${token}` }})
      .then(res=>res.json()).then(setMatches);
    fetch('/api/events').then(res=>res.json()).then(setEvents);
  },[]);

  return e('div', { className: 'p-4' },
    e('h1', { className: 'text-xl mb-2' }, `Bienvenido ${user.name}`),
    e('h2', { className: 'text-lg mt-4' }, 'Coincidencias'),
    e('ul', null, matches.map(m => e('li', {key:m._id}, m.name + ' - ' + m.role))),
    e('h2', { className: 'text-lg mt-4' }, 'Eventos'),
    e('ul', null, events.map(ev => e('li',{key:ev._id}, ev.title + ' (' + ev.location + ')')))
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login');
  if (!user) {
    return view === 'login'
      ? e('div', null, e(Login,{onLogin:setUser}), e('p', {className:'mt-2'}, e('a',{href:'#',onClick:()=>setView('register')},'Crear cuenta')))
      : e('div', null, e(Register,{onRegister:()=>setView('login')}), e('p', {className:'mt-2'}, e('a',{href:'#',onClick:()=>setView('login')},'Volver a ingresar')));
  }
  return e(Home,{user});
}

ReactDOM.render(e(App), document.getElementById('root'));
