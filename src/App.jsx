import { useEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, NavLink, Navigate, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import {
  Activity, BarChart3, Bell, CalendarDays, ChevronDown, ChevronLeft, ChevronRight,
  Church, Download, Edit3, Eye, FileText, Languages, LayoutDashboard, LogOut,
  Menu, Moon, Settings, Trash2, Upload, UserRound, Users, X, Search, ShieldCheck,
  GraduationCap, School, BookOpen, HandHeart, Save, RefreshCw
} from 'lucide-react'
import './App.css'

const STORAGE = {
  members: 'religious-info-members',
  attendance: 'religious-info-attendance',
  grades: 'religious-info-grades',
  settings: 'religious-info-settings',
  language: 'religious-info-language',
  activities: 'religious-info-activities',
}

const getStored = (key, fallback) => {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value ?? fallback
  } catch {
    return fallback
  }
}

const titles = ['Mr', 'Ato', 'Priest', 'Deacon', 'Doctor', 'Professor', 'Engineer', 'Sister', 'Mrs', 'Miss', 'Sheikh', 'Pastor', 'Other']
const religionNames = {
  orthodox: 'Ethiopian Orthodox Tewahedo',
  muslim: 'Muslim',
  catholic: 'Catholic',
  protestant: 'Protestant',
}
const amharicReligionNames = {
  orthodox: 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ',
  muslim: 'ሙስሊም',
  catholic: 'ካቶሊክ',
  protestant: 'ፕሮተስታንት',
}

function copy(o) {
  return JSON.stringify(o)
}

function App() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem('religious-info-session') === 'active')
  const [language, setLanguage] = useState(() => getStored(STORAGE.language, 'en'))
  const [members, setMembers] = useState(() => getStored(STORAGE.members, []))
  const [attendance, setAttendance] = useState(() => getStored(STORAGE.attendance, []))
  const [grades, setGrades] = useState(() => getStored(STORAGE.grades, []))
  const [settings, setSettings] = useState(() => getStored(STORAGE.settings, { organization: 'Religious Info', branch: 'Main Branch' }))
  const [activities, setActivities] = useState(() => getStored(STORAGE.activities, [
    { id: 1, text: 'System initialized', time: 'Today', type: 'system' },
  ]))

  useEffect(() => localStorage.setItem(STORAGE.members, JSON.stringify(members)), [members])
  useEffect(() => localStorage.setItem(STORAGE.attendance, JSON.stringify(attendance)), [attendance])
  useEffect(() => localStorage.setItem(STORAGE.grades, JSON.stringify(grades)), [grades])
  useEffect(() => localStorage.setItem(STORAGE.settings, JSON.stringify(settings)), [settings])
  useEffect(() => localStorage.setItem(STORAGE.language, JSON.stringify(language)), [language])
  useEffect(() => localStorage.setItem(STORAGE.activities, JSON.stringify(activities)), [activities])

  const addActivity = (text, type = 'member') => {
    setActivities(current => [{ id: Date.now(), text, time: 'Just now', type }, ...current].slice(0, 20))
  }

  if (!loggedIn) {
    return <Login language={language} setLanguage={setLanguage} onLogin={() => {
      sessionStorage.setItem('religious-info-session', 'active')
      setLoggedIn(true)
    }} />
  }

  return (
    <BrowserRouter>
      <Shell
        language={language}
        setLanguage={setLanguage}
        settings={settings}
        setSettings={setSettings}
        members={members}
        setMembers={setMembers}
        attendance={attendance}
        setAttendance={setAttendance}
        grades={grades}
        setGrades={setGrades}
        activities={activities}
        addActivity={addActivity}
        onLogout={() => {
          sessionStorage.removeItem('religious-info-session')
          setLoggedIn(false)
        }}
      />
    </BrowserRouter>
  )
}

function Login({ language, setLanguage, onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventEventDefault?.()
    event.preventDefault()
    if (!username.trim()) return setError(language === 'en' ? 'Username is required.' : 'የተጠቃሚ ስም ያስፈልጋል።')
    if (!password) return setError(language === 'en' ? 'Password is required.' : 'የይለፍ ቃል ያስፈልጋል።')
    onLogin()
  }
  return (
    <div className="login-page">
      <div className="login-language">
        <Languages size={17} />
        <button onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}>
          {language === 'en' ? 'አማርኛ' : 'English'}
        </button>
      </div>
      <div className="login-card">
        <div className="login-brand">
          <div className="brand-mark"><Church size={38} /></div>
          <h1>Religious Info</h1>
          <p>{language === 'en' ? 'Religious Information & Member Management' : 'የሃይማኖት መረጃ እና አባል አስተዳደር'}</p>
        </div>
        <div className="login-form-heading">
          <h2>{language === 'en' ? 'Welcome back' : 'እንኳን ደህና መጣህ'}</h2>
          <span>{language === 'en' ? 'Sign in to continue' : 'ለመቀጠል ይግቡ'}</span>
        </div>
        <form onSubmit={submit}>
          <label>{language === 'en' ? 'Username' : 'የተጠቃሚ ስም'} <span>*</span></label>
          <div className="input-with-icon"><UserRound size={18} /><input value={username} onChange={e => setUsername(e.target.value)} placeholder={language === 'en' ? 'Enter username' : 'የተጠቃሚ ስም ያስገቡ'} /></div>
          <label>{language === 'en' ? 'Password' : 'የይለፍ ቃል'} <span>*</span></label>
          <div className="input-with-icon"><ShieldCheck size={18} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" /><button type="button" className="eye-button" onClick={() => setShowPassword(v => !v)}>{showPassword ? 'Hide' : 'Show'}</button></div>
          {error && <div className="form-error">{error}</div>}
          <button className="primary-button login-button" type="submit">{language === 'en' ? 'Sign in' : 'ግባ'}</button>
        </form>
        <div className="demo-note">{language === 'en' ? 'Demo: enter any username and password' : 'ማሳያ: ማንኛውንም ስም እና የይለፍ ቃል ይጠቀሙ'}</div>
      </div>
    </div>
  )
}

function Shell(props) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const language = props.language
  const t = (en, am) => language === 'en' ? en : am
  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} t={t} />
      <div className="main-shell">
        <Header {...props} t={t} openMenu={() => setMobileOpen(true)} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard {...props} t={t} />} />
            <Route path="/orthodox" element={<CategoryPage religion="orthodox" {...props} t={t} />} />
            <Route path="/orthodox/:affiliation" element={<MemberManagement {...props} t={t} />} />
            <Route path="/muslim" element={<CategoryPage religion="muslim" {...props} t={t} />} />
            <Route path="/catholic" element={<CategoryPage religion="catholic" {...props} t={t} />} />
            <Route path="/protestant" element={<CategoryPage religion="protestant" {...props} t={t} />} />
            <Route path="/attendance" element={<Attendance {...props} t={t} />} />
            <Route path="/grades" element={<Grades {...props} t={t} />} />
            <Route path="/reports" element={<Reports {...props} t={t} />} />
            <Route path="/settings" element={<SettingsPage {...props} t={t} />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen, t }) {
  const [orthodoxOpen, setOrthodoxOpen] = useState(true)
  const items = [
    { to: '/dashboard', icon: LayoutDashboard, label: t('Dashboard', 'ዳሽቦርድ') },
  ]
  return (
    <>
      {mobileOpen && <button className="drawer-backdrop" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-mark"><Church size={23} /></div>
          {!collapsed && <div><strong>Religious Info</strong><span>Management System</span></div>}
        </div>
        <button className="collapse-button" onClick={() => setCollapsed(v => !v)} aria-label="Collapse sidebar">
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
        <nav>
          {items.map(item => (
            <NavLink key={item.to} to={item.to} onClick={() => setMobileOpen(false)} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <item.icon size={19} /><span>{item.label}</span>
            </NavLink>
          ))}
          <button className="nav-item expandable" onClick={() => setOrthodoxOpen(v => !v)}>
            <Church size={19} /><span>{t('Ethiopian Orthodox', 'ኦርቶዶክስ ተዋሕዶ')}</span><ChevronDown className={orthodoxOpen ? 'rotated' : ''} size={15} />
          </button>
          {orthodoxOpen && (
            <div className="nav-children">
              <NavLink to="/orthodox/mahibere-kidusan" onClick={() => setMobileOpen(false)}>{t('Mahibere Kidusan', 'ማህበረ ቅዱሳን')}</NavLink>
              <NavLink to="/orthodox/gibi-gubae" onClick={() => setMobileOpen(false)}>{t('Gibi Gubae', 'ግቢ ጉባኤ')}</NavLink>
              <NavLink to="/orthodox/sunday-school" onClick={() => setMobileOpen(false)}>{t('Sunday School', 'የእሑድ ትምህርት ቤት')}</NavLink>
            </div>
          )}
          {[
            ['/muslim', UserRound, t('Muslim', 'ሙስሊም')],
            ['/catholic', Church, t('Catholic', 'ካቶሊክ')],
            ['/protestant', HandHeart, t('Protestant', 'ፕሮተስታንት')],
          ].map(([to, Icon, label]) => (
            <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
          <div className="nav-divider" />
          {[
            ['/attendance', CalendarDays, t('Attendance', 'ተሳትፎ')],
            ['/grades', GraduationCap, t('Grades', 'ውጤቶች')],
            ['/reports', BarChart3, t('Reports', 'ሪፖርቶች')],
            ['/settings', Settings, t('Settings', 'ቅንብሮች')],
          ].map(([to, Icon, label]) => (
            <NavLink key={to} to={to} onClick={() => setMobileOpen(false)} className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <Icon size={19} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}

function Header({ language, setLanguage, settings, onLogout, t, openMenu }) {
  const [profileOpen, setProfileOpen] = useState(false)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [activityOpen, setActivityOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  return (
    <header className="top-header">
      <button className="mobile-menu" onClick={openMenu} aria-label="Open menu"><Menu size={21} /></button>
      <div className="header-welcome">
        <span>{t('Welcome back', 'እንኳን ደህና መጣህ')}</span>
        <strong>{settings.organization}</strong>
      </div>
      <div className="header-actions">
        <div className="header-popover-wrap">
          <button className="icon-button" onClick={() => setCalendarOpen(v => !v)} title="Calendar"><CalendarDays size={19} /></button>
          {calendarOpen && <CalendarPopover t={t} close={() => setCalendarOpen(false)} />}
        </div>
        <div className="header-popover-wrap">
          <button className="icon-button" onClick={() => setActivityOpen(v => !v)} title="Activity"><Activity size={19} /></button>
          {activityOpen && <MiniPopover title={t('Recent activity', 'የቅርብ ጊዜ እንቅስቃሴ')} items={[t('New dashboard view', 'አዲስ ዳሽቦርድ'), t('Member records available', 'አባላት ተዘጋጅተዋል')]} close={() => setActivityOpen(false)} />}
        </div>
        <div className="header-popover-wrap">
          <button className="icon-button notification" onClick={() => setNotificationOpen(v => !v)} title="Notifications"><Bell size={19} /><span /></button>
          {notificationOpen && <MiniPopover title={t('Notifications', 'ማሳወቂያዎች')} items={[t('Your data is stored locally', 'ውሂብዎ በዚህ መሳሪያ ተቀምጧል')]} close={() => setNotificationOpen(false)} />}
        </div>
        <button className="language-button" onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}><Languages size={17} /><span>{language === 'en' ? 'EN' : 'አማ'}</span></button>
        <div className="header-profile-wrap">
          <button className="profile-button" onClick={() => setProfileOpen(v => !v)}>
            <div className="avatar">SA</div><div className="profile-copy"><strong>System Admin</strong><span>{t('Administrator', 'አስተዳዳሪ')}</span></div><ChevronDown size={14} />
          </button>
          {profileOpen && (
            <div className="profile-menu">
              <button><UserRound size={16} />{t('View Profile', 'መገለጫ ይመልከቱ')}</button>
              <button><Upload size={16} />{t('Change Profile Photo', 'የመገለጫ ፎቶ ይቀይሩ')}</button>
              <NavLink to="/settings"><Settings size={16} />{t('Application Settings', 'የመተግበሪያ ቅንብሮች')}</NavLink>
              <NavLink to="/settings"><Download size={16} />{t('Backup and Restore', 'መጠባበቂ እና መመለስ')}</NavLink>
              <button className="logout" onClick={onLogout}><LogOut size={16} />{t('Logout', 'ውጣ')}</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

function MiniPopover({ title, items, close }) {
  return (
    <div className="header-popover">
      <div className="popover-title"><strong>{title}</strong><button onClick={close}><X size={14} /></button></div>
      {items.map((item, index) => <div className="activity-row" key={index}><span /><p>{item}</p></div>)}
    </div>
  )
}

function CalendarPopover({ t, close }) {
  const [mode, setMode] = useState('gregorian')
  const now = new Date()
  const dateText = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  const ethiopian = new Intl.DateTimeFormat('am-ET-u-ca-ethiopic', { dateStyle: 'full' }).format(now)
  return (
    <div className="header-popover calendar-popover">
      <div className="popover-title"><strong>{t('Calendar', 'የቀን መቁጠሪያ')}</strong><button onClick={close}><X size={14} /></button></div>
      <div className="calendar-tabs"><button className={mode === 'gregorian' ? 'active' : ''} onClick={() => setMode('gregorian')}>Gregorian</button><button className={mode === 'ethiopian' ? 'active' : ''} onClick={() => setMode('ethiopian')}>Ethiopian</button><button className={mode === 'both' ? 'active' : ''} onClick={() => setMode('both')}>Both</button></div>
      {(mode === 'gregorian' || mode === 'both') && <div className="calendar-date"><CalendarDays size={18} /><span>{dateText}</span></div>}
      {(mode === 'ethiopian' || mode === 'both') && <div className="calendar-date"><CalendarDays size={18} /><span>{ethiopian}</span></div>}
    </div>
  )
}

function Dashboard({ members, activities, t, language }) {
  const navigate = useNavigate()
  const categoryStats = [
    { key: 'orthodox', icon: Church, color: 'purple' },
    { key: 'muslim', icon: Moon, color: 'green' },
    { key: 'catholic', icon: Church, color: 'blue' },
    { key: 'protestant', icon: HandHeart, color: 'orange' },
  ]
  const recent = [...members].slice(-5).reverse()
  return (
    <div className="page">
      <div className="dashboard-hero">
        <div>
          <span className="eyebrow">{t('ORGANIZATION OVERVIEW', 'የድርጅት አጠቃላይ እይታ')}</span>
          <h1>{t('Religious Community Dashboard', 'የሃይማኖት ማህበረሰብ ዳሽቦርድ')}</h1>
          <p>{t('Manage members, programs and records in one place.', 'አባላትን፣ ፕሮግራሞችን እና መዛግብትን በአንድ ቦታ ያስተዳድሩ።')}</p>
        </div>
        <div className="dashboard-logo"><Church size={44} /></div>
      </div>
      <div className="stats-grid">
        {categoryStats.map(({ key, icon: Icon, color }) => (
          <button className={`stat-card ${color}`} key={key} onClick={() => navigate(key === 'orthodox' ? '/orthodox/mahibere-kidusan' : `/${key}`)}>
            <div className="stat-icon"><Icon size={23} /></div>
            <div><span>{language === 'en' ? religionNames[key] : amharicReligionNames[key]}</span><strong>{members.filter(member => member.religion === key).length}</strong><small>{t('registered members', 'የተመዘገቡ አባላት')}</small></div>
            <ChevronRight size={17} />
          </button>
        ))}
      </div>
      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><span>{t('RECENT REGISTRATIONS', 'የቅርብ ጊዜ ምዝገባዎች')}</span><h2>{t('Latest Members', 'አዳዲስ አባላት')}</h2></div><button onClick={() => navigate('/orthodox/mahibere-kidusan')}><Eye size={15} /> {t('View all', 'ሁሉንም እይ')}</button></div>
          {recent.length ? (
            <div className="recent-list">
              {recent.map(member => (
                <div className="recent-row" key={member.id}><div className="member-avatar">{member.fullName?.charAt(0)}</div><div><strong>{member.fullName}</strong><span>{member.religion === 'orthodox' ? member.affiliation : religionNames[member.religion]}</span></div><small>{member.registrationDate}</small></div>
              ))}
            </div>
          ) : <div className="empty-state"><Users size={28} /><p>{t('No members registered yet', 'እስካሁን አባል አልተመዘገበም')}</p></div>}
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading"><div><span>{t('ACTIVITY', 'እንቅስቃሴ')}</span><h2>{t('Recent Updates', 'የቅርብ ጊዜ ዝመናዎች')}</h2></div></div>
          <div className="activity-list">
            {activities.slice(0, 6).map(item => (
              <div className="activity-item" key={item.id}><div className={`activity-dot ${item.type}`} /><div><strong>{item.text}</strong><span>{item.time}</span></div></div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

function CategoryPage({ religion, members, t, language, setMembers, addActivity }) {
  const [registerOpen, setRegisterOpen] = useState(false)
  const navigate = useNavigate()
  const categoryMembers = members.filter(member => member.religion === religion)
  const name = language === 'en' ? religionNames[religion] : amharicReligionNames[religion]
  return (
    <div className="page">
      <PageHeading eyebrow={t('RELIGIOUS CATEGORY', 'የሃይማኖት ምድብ')} title={name} actions={<button className="primary-button" onClick={() => setRegisterOpen(true)}><UserRound size={16} /> {t('Register Member', 'አባል ይመዝግቡ')}</button>} />
      {religion === 'orthodox' ? (
        <div className="affiliation-grid">
          {[
            ['mahibere-kidusan', 'Mahibere Kidusan', 'ማህበረ ቅዱሳን', Users],
            ['gibi-gubae', 'Gibi Gubae', 'ግቢ ጉባኤ', School],
            ['sunday-school', 'Sunday School', 'የእሑድ ትምህርት ቤት', GraduationCap],
          ].map(([key, en, am, Icon]) => (
            <div className="category-card" key={key}>
              <div className="category-card-icon"><Icon size={26} /></div>
              <span>{t(en, am)}</span><strong>{categoryMembers.filter(member => member.affiliation === key).length}</strong><small>{t('registered members', 'የተመዘገቡ አባላት')}</small>
              <div className="card-actions"><button onClick={() => navigate(`/orthodox/${key}`)}>{t('View Details', 'ዝርዝር እይ')}</button><button onClick={() => setRegisterOpen(true)}>{t('Register', 'ይመዝገቡ')}</button></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="category-summary-card">
          <div className="category-card-icon"><Church size={28} /></div>
          <div><span>{name}</span><strong>{categoryMembers.length}</strong><small>{t('registered members', 'የተመዘገቡ አባላት')}</small></div>
        </div>
      )}
      {registerOpen && <SharedMemberRegistration religion={religion} affiliation={religion === 'orthodox' ? 'mahibere-kidusan' : ''} members={members} setMembers={setMembers} addActivity={addActivity} language={language} close={() => setRegisterOpen(false)} />}
      {categoryMembers.length > 0 && <MemberTable religion={religion} members={members} setMembers={setMembers} addActivity={addActivity} language={language} t={t} />}
    </div>
  )
}

function PageHeading({ eyebrow, title, actions }) {
  return <div className="page-heading"><div><span>{eyebrow}</span><h1>{title}</h1></div>{actions}</div>
}

function MemberManagement(props) {
  const { affiliation } = useParams()
  const [registerOpen, setRegisterOpen] = useState(false)
  const labels = {
    'mahibere-kidusan': props.t('Mahibere Kidusan', 'ማህበረ ቅዱሳን'),
    'gibi-gubae': props.t('Gibi Gubae', 'ግቢ ጉባኤ'),
    'sunday-school': props.t('Sunday School', 'የእሑድ ትምህርት ቤት'),
  }
  return (
    <div className="page">
      <PageHeading eyebrow={props.t('ETHIOPIAN ORTHODOX TEWAHEDO', 'የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ')} title={labels[affiliation]} actions={<button className="primary-button" onClick={() => setRegisterOpen(true)}><UserRound size={16} /> {props.t('Register Member', 'አባል ይመዝግቡ')}</button>} />
      {registerOpen && <SharedMemberRegistration religion="orthodox" affiliation={affiliation} {...props} close={() => setRegisterOpen(false)} />}
      <MemberTable religion="orthodox" affiliation={affiliation} {...props} />
    </div>
  )
}

function SharedMemberRegistration({ religion, affiliation: initialAffiliation, members, setMembers, addActivity, language, close }) {
  const [form, setForm] = useState({
    title: '', customTitle: '', fullName: '', age: '', gender: '', dob: '', phone: '', email: '',
    address: '', photo: '', religion, affiliation: initialAffiliation || 'mahibere-kidusan',
    academicYear: '', ageGroup: '',
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')
  const t = (en, am) => language === 'en' ? en : am
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }))
  const generateId = () => {
    const prefix = religion === 'orthodox' ? 'ORT' : religion.slice(0, 3).toUpperCase()
    let id
    do id = `${prefix}-${String(Date.now()).slice(-6)}`
    while (members.some(member => member.id === id))
    return id
  }
  const submit = event => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.fullName.trim()) nextErrors.fullName = t('Full name is required.', 'ሙሉ ስም ያስፈልጋል።')
    if (!form.gender) nextErrors.gender = t('Gender is required.', 'ጾታ ያስፈልጋል።')
    if (!form.dob) nextErrors.dob = t('Date of birth is required.', 'የትውልድ ቀን ያስፈልጋል።')
    if (!form.phone.trim()) nextErrors.phone = t('Phone number is required.', 'ስልክ ቁጥር ያስፈልጋል።')
    else if (!/^[+()\d\s-]{7,20}$/.test(form.phone)) nextErrors.phone = t('Enter a valid phone number.', 'ትክክለኛ ስልክ ቁጥር ያስገቡ።')
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = t('Enter a valid email address.', 'ትክክለኛ ኢሜይል ያስገቡ።')
    if (religion === 'orthodox' && form.affiliation === 'gibi-gubae' && !form.academicYear) nextErrors.academicYear = t('Academic year is required.', 'የትምህርት ዓመት ያስፈልጋል።')
    if (religion === 'orthodox' && form.affiliation === 'sunday-school' && !form.ageGroup) nextErrors.ageGroup = t('Age group is required.', 'የእድሜ ክፍል ያስፈልጋል።')
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const member = {
      ...form,
      id: generateId(),
      title: form.title === 'Other' ? form.customTitle : form.title,
      age: form.age || (form.dob ? Math.max(0, new Date().getFullYear() - new Date(form.dob).getFullYear()) : ''),
      registrationDate: new Date().toISOString().slice(0, 10),
    }
    setMembers(current => [...current, member])
    addActivity(`${member.fullName} registered`, 'member')
    setSuccess(t('Member registered successfully.', 'አባል በተሳካ ሁኔታ ተመዝግቧል።'))
    setTimeout(close, 900)
  }
  const photoChange = event => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => update('photo', reader.result)
    reader.readAsDataURL(file)
  }
  return (
    <div className="modal-backdrop">
      <div className="modal registration-modal">
        <div className="modal-heading"><div><span>{t('MEMBER REGISTRATION', 'የአባል ምዝገባ')}</span><h2>{t('Register New Member', 'አዲስ አባል ይመዝግቡ')}</h2></div><button onClick={close}><X size={19} /></button></div>
        <form onSubmit={submit}>
          <div className="form-grid">
            <Field label={t('Title / Role', 'የማዕረግ / ሚና')}><select value={form.title} onChange={e => update('title', e.target.value)}><option value="">Select</option>{titles.map(title => <option key={title} value={title}>{title}{title !== 'Other' ? ` - ${title}` : ''}</option>)}</select></Field>
            {form.title === 'Other' && <Field label={t('Custom title', 'ሌላ ማዕረግ')}><input value={form.customTitle} onChange={e => update('customTitle', e.target.value)} /></Field>}
            <Field label={`${t('Full Name', 'ሙሉ ስም')} *`} error={errors.fullName}><input value={form.fullName} onChange={e => update('fullName', e.target.value)} /></Field>
            <Field label={t('Gender', 'ጾታ') + ' *'} error={errors.gender}><select value={form.gender} onChange={e => update('gender', e.target.value)}><option value="">Select</option><option>Male</option><option>Female</option></select></Field>
            <Field label={`${t('Date of Birth', 'የትውልድ ቀን')} *`} error={errors.dob}><input type="date" value={form.dob} onChange={e => update('dob', e.target.value)} /></Field>
            <Field label={t('Age', 'እድሜ')}><input type="number" min="0" value={form.age} onChange={e => update('age', e.target.value)} /></Field>
            <Field label={`${t('Phone Number', 'ስልክ ቁጥር')} *`} error={errors.phone}><input value={form.phone} onChange={e => update('phone', e.target.value)} /></Field>
            <Field label={t('Email Address', 'ኢሜይል አድራሻ')} error={errors.email}><input type="email" value={form.email} onChange={e => update('email', e.target.value)} /></Field>
            <Field label={t('Address', 'አድራሻ')}><input value={form.address} onChange={e => update('address', e.target.value)} /></Field>
            {religion === 'orthodox' && (
              <>
                <Field label={`${t('Orthodox Affiliation', 'የኦርቶዶክስ አጋርነት')} *`}><select value={form.affiliation} onChange={e => update('affiliation', e.target.value)}><option value="mahibere-kidusan">Mahibere Kidusan</option><option value="gibi-gubae">Gibi Gubae</option><option value="sunday-school">Sunday School</option></select></Field>
                {form.affiliation === 'gibi-gubae' && <Field label={`${t('Academic Year', 'የትምህርት ዓመት')} *`} error={errors.academicYear}><select value={form.academicYear} onChange={e => update('academicYear', e.target.value)}><option value="">Select</option>{[1,2,3,4,5,6,7].map(year => <option key={year} value={year}>{t(`Year ${year}`, `ዓመት ${year}`)}</option>)}</select></Field>}
                {form.affiliation === 'sunday-school' && <Field label={`${t('Age Group', 'የእድሜ ክፍል')} *`} error={errors.ageGroup}><select value={form.ageGroup} onChange={e => update('ageGroup', e.target.value)}><option value="">Select</option><option value="children">{t('Children', 'ህጻናት')}</option><option value="youth">{t('Youth', 'ወጣቶች')}</option><option value="adults">{t('Adults', 'አዋቂዎች')}</option></select></Field>}
              </>
            )}
            <Field label={t('Member Photo', 'የአባል ፎቶ')}><div className="photo-upload">{form.photo ? <img src={form.photo} alt="Preview" /> : <Upload size={20} />}<input type="file" accept="image/*" onChange={photoChange} /></div></Field>
          </div>
          {success && <div className="form-success">{success}</div>}
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={close}>{t('Cancel', 'ሰርዝ')}</button><button type="submit" className="primary-button"><Save size={16} /> {t('Save Member', 'አባል አስቀምጥ')}</button></div>
        </form>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return <label className="form-field"><span>{label}</span>{children}{error && <small className="field-error">{error}</small>}</label>
}

function MemberTable({ religion, affiliation, members, setMembers, addActivity, language, t }) {
  const [search, setSearch] = useState('')
  const [gender, setGender] = useState('')
  const [date, setDate] = useState('')
  const [viewMember, setViewMember] = useState(null)
  const [editMember, setEditMember] = useState(null)
  const [deleteMember, setDeleteMember] = useState(null)
  let filtered = members.filter(member => member.religion === religion)
  if (affiliation) filtered = filtered.filter(member => member.affiliation === affiliation)
  filtered = filtered.filter(member => {
    const matchesSearch = !search || member.id.toLowerCase().includes(search.toLowerCase()) || member.fullName.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (!gender || member.gender === gender) && (!date || member.registrationDate === date)
  })
  const remove = () => {
    setMembers(current => current.filter(member => member.id !== deleteMember.id))
    addActivity(`${deleteMember.fullName} deleted`, 'delete')
    setDeleteMember(null)
  }
  const saveEdit = (event, member) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setMembers(current => current.map(item => item.id === member.id ? {
      ...item,
      fullName: data.get('fullName'),
      gender: data.get('gender'),
      phone: data.get('phone'),
      email: data.get('email'),
      address: data.get('address'),
    } : item))
    addActivity(`${member.fullName} updated`, 'edit')
    setEditMember(null)
  }
  return (
    <section className="panel member-panel">
      <div className="table-toolbar">
        <div className="search-box"><Search size={17} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder={t('Search ID or name...', 'በመለያ ወይም ስም ይፈልጉ...')} /></div>
        <select value={gender} onChange={e => setGender(e.target.value)}><option value="">All genders</option><option>Male</option><option>Female</option></select>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} />
        <button className="secondary-button" onClick={() => { setSearch(''); setGender(''); setDate('') }}><RefreshCw size={15} /> {t('Clear', 'አጽዳ')}</button>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>{t('Member ID', 'የአባል መለያ')}</th><th>{t('Photo', 'ፎቶ')}</th><th>{t('Full Name', 'ሙሉ ስም')}</th><th>{t('Gender', 'ጾታ')}</th><th>{t('Age', 'እድሜ')}</th><th>{t('Phone Number', 'ስልክ')}</th><th>{t('Registration Date', 'የምዝገባ ቀን')}</th><th>{t('Actions', 'ድርጊቶች')}</th></tr></thead>
          <tbody>
            {filtered.map(member => (
              <tr key={member.id}>
                <td><strong className="member-id">{member.id}</strong></td>
                <td>{member.photo ? <img className="table-photo" src={member.photo} alt="" /> : <div className="table-avatar">{member.fullName?.charAt(0)}</div>}</td>
                <td><strong>{member.fullName}</strong></td><td>{member.gender}</td><td>{member.age}</td><td>{member.phone}</td><td>{member.registrationDate}</td>
                <td><div className="row-actions"><button title="View" onClick={() => setViewMember(member)}><Eye size={15} /></button><button title="Edit" onClick={() => setEditMember(member)}><Edit3 size={15} /></button><button className="delete" title="Delete" onClick={() => setDeleteMember(member)}><Trash2 size={15} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <div className="empty-state"><Users size={30} /><p>{t('No member records found', 'የአባል መዝገብ አልተገኘም')}</p></div>}
      </div>
      {viewMember && <div className="modal-backdrop"><div className="modal detail-modal"><div className="modal-heading"><div><span>{t('MEMBER DETAILS', 'የአባል ዝርዝሮች')}</span><h2>{viewMember.fullName}</h2></div><button onClick={() => setViewMember(null)}><X size={19} /></button></div><div className="detail-grid"><Detail label={t('Member ID', 'የአባል መለያ')} value={viewMember.id} /><Detail label={t('Religion', 'ሃይማኖት')} value={religionNames[viewMember.religion] || viewMember.religion} /><Detail label={t('Affiliation', 'አጋርነት')} value={viewMember.affiliation || '-'} /><Detail label={t('Gender', 'ጾታ')} value={viewMember.gender} /><Detail label={t('Phone', 'ስልክ')} value={viewMember.phone} /><Detail label={t('Email', 'ኢሜይል')} value={viewMember.email || '-'} /><Detail label={t('Address', 'አድራሻ')} value={viewMember.address || '-'} /><Detail label={t('Registration Date', 'የምዝገባ ቀን')} value={viewMember.registrationDate} /></div></div></div>}
      {editMember && <div className="modal-backdrop"><form className="modal edit-modal" onSubmit={event => saveEdit(event, editMember)}><div className="modal-heading"><div><span>{t('EDIT MEMBER', 'አባል ያርትዑ')}</span><h2>{editMember.fullName}</h2></div><button type="button" onClick={() => setEditMember(null)}><X size={19} /></button></div><div className="form-grid"><Field label={t('Full Name', 'ሙሉ ስም')}><input name="fullName" defaultValue={editMember.fullName} required /></Field><Field label={t('Gender', 'ጾታ')}><select name="gender" defaultValue={editMember.gender}><option>Male</option><option>Female</option></select></Field><Field label={t('Phone Number', 'ስልክ')}><input name="phone" defaultValue={editMember.phone} /></Field><Field label={t('Email', 'ኢሜይል')}><input name="email" defaultValue={editMember.email} /></Field><Field label={t('Address', 'አድራሻ')}><input name="address" defaultValue={editMember.address} /></Field></div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setEditMember(null)}>{t('Cancel', 'ሰርዝ')}</button><button type="submit" className="primary-button">{t('Save Changes', 'ለውጦችን አስቀምጥ')}</button></div></form></div>}
      {deleteMember && <div className="modal-backdrop"><div className="modal confirm-modal"><div className="confirm-icon"><Trash2 size={25} /></div><h2>{t('Delete member?', 'አባል ይሰረዝ?')}</h2><p>{t(`Are you sure you want to delete ${deleteMember.fullName}?`, `${deleteMember.fullName} ይሰረዙ ይፈልጋሉ?`)}</p><div className="modal-actions"><button className="secondary-button" onClick={() => setDeleteMember(null)}>{t('Cancel', 'ሰርዝ')}</button><button className="danger-button" onClick={remove}>{t('Delete', 'ሰርዝ')}</button></div></div></div>}
    </section>
  )
}

function Detail({ label, value }) {
  return <div className="detail-item"><span>{label}</span><strong>{value}</strong></div>
}

function Attendance({ members, attendance, setAttendance, addActivity, t, language }) {
  const sundayMembers = members.filter(member => member.religion === 'orthodox' && member.affiliation === 'sunday-school')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [marks, setMarks] = useState({})
  const save = () => {
    if (!sundayMembers.length) return
    const record = { id: Date.now(), date, marks }
    setAttendance(current => [...current.filter(item => item.date !== date), record])
    addActivity(`Attendance saved for ${date}`, 'attendance')
  }
  const totals = sundayMembers.map(member => {
    const records = attendance.map(record => record.marks[member.id]).filter(value => value)
    const present = records.filter(value => value === 'present').length
    return { member, percent: records.length ? Math.round(present / records.length * 100) : 0 }
  })
  return (
    <div className="page">
      <PageHeading eyebrow={t('SUNDAY SCHOOL', 'የእሑድ ትምህርት ቤት')} title={t('Attendance Management', 'የተሳትፎ አስተዳደር')} actions={<button className="primary-button" onClick={save}><Save size={16} /> {t('Save Attendance', 'ተሳትፎ አስቀምጥ')}</button>} />
      <div className="two-column">
        <section className="panel">
          <div className="panel-heading"><div><span>{t('DAILY RECORD', 'የዕለት መዝገብ')}</span><h2>{t('Mark Attendance', 'ተሳትፎ ይመዝግቡ')}</h2></div><input type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
          {sundayMembers.length ? sundayMembers.map(member => <div className="attendance-row" key={member.id}><div className="member-avatar">{member.fullName.charAt(0)}</div><div className="attendance-name"><strong>{member.fullName}</strong><span>{member.id}</span></div><div className="attendance-buttons"><button className={marks[member.id] === 'present' ? 'present active' : 'present'} onClick={() => setMarks(current => ({ ...current, [member.id]: 'present' }))}>{t('Present', 'ቀርቧል')}</button><button className={marks[member.id] === 'absent' ? 'absent active' : 'absent'} onClick={() => setMarks(current => ({ ...current, [member.id]: 'absent' }))}>{t('Absent', 'አልቀረም')}</button></div></div>) : <div className="empty-state"><Users size={30} /><p>{t('Register Sunday School members first', 'መጀመሪያ የእሑድ ትምህርት ቤት አባላትን ይመዝግቡ')}</p></div>}
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span>{t('SUMMARY', 'ማጠቃለያ')}</span><h2>{t('Attendance History', 'የተሳትፎ ታሪክ')}</h2></div></div>
          {totals.map(({ member, percent }) => <div className="percentage-row" key={member.id}><div><strong>{member.fullName}</strong><span>{percent}%</span></div><div className="progress"><span style={{ width: `${percent}%` }} /></div></div>)}
          {!attendance.length && <div className="empty-state"><CalendarDays size={30} /><p>{t('No attendance records yet', 'እስካሁን የተሳትፎ መዝገብ የለም')}</p></div>}
        </section>
      </div>
    </div>
  )
}

function Grades({ members, grades, setGrades, addActivity, t }) {
  const sundayMembers = members.filter(member => member.religion === 'orthodox' && member.affiliation === 'sunday-school')
  const [form, setForm] = useState({ memberId: '', subject: '', assessment: '', score: '', total: '100', date: new Date().toISOString().slice(0, 10) })
  const update = (key, value) => setForm(current => ({ ...current, [key]: value }))
  const submit = event => {
    event.preventDefault()
    if (!form.memberId || !form.subject || !form.assessment || form.score === '' || !form.total) return
    const percentage = Math.round(Number(form.score) / Number(form.total) * 100)
    const grade = percentage >= 90 ? 'A' : percentage >= 80 ? 'B' : percentage >= 70 ? 'C' : percentage >= 60 ? 'D' : 'F'
    setGrades(current => [...current, { id: Date.now(), ...form, percentage, grade, status: percentage >= 60 ? 'Pass' : 'Fail' }])
    addActivity(`Grade recorded for ${sundayMembers.find(member => member.id === form.memberId)?.fullName || 'member'}`, 'grade')
  }
  const remove = id => setGrades(current => current.filter(item => item.id !== id))
  return (
    <div className="page">
      <PageHeading eyebrow={t('SUNDAY SCHOOL', 'የእሑድ ትምህርት ቤት')} title={t('Grades & Results', 'ውጤቶች እና ውጤቶች')} />
      <div className="two-column grades-layout">
        <section className="panel">
          <div className="panel-heading"><div><span>{t('ASSESSMENT', 'ግምገማ')}</span><h2>{t('Record Result', 'ውጤት ይመዝግቡ')}</h2></div></div>
          <form className="grade-form" onSubmit={submit}>
            <Field label={t('Member', 'አባል')}><select value={form.memberId} onChange={e => update('memberId', e.target.value)} required><option value="">Select member</option>{sundayMembers.map(member => <option value={member.id} key={member.id}>{member.fullName}</option>)}</select></Field>
            <Field label={t('Subject', 'ትምህርት')}><input value={form.subject} onChange={e => update('subject', e.target.value)} required /></Field>
            <Field label={t('Exam / Assessment', 'ፈተና / ግምገማ')}><input value={form.assessment} onChange={e => update('assessment', e.target.value)} required /></Field>
            <div className="form-grid two"><Field label={t('Score', 'ውጤት')}><input type="number" value={form.score} onChange={e => update('score', e.target.value)} required /></Field><Field label={t('Total Marks', 'ጠቅላላ ውጤት')}><input type="number" value={form.total} onChange={e => update('total', e.target.value)} required /></Field></div>
            <Field label={t('Assessment Date', 'የግምገማ ቀን')}><input type="date" value={form.date} onChange={e => update('date', e.target.value)} /></Field>
            <button className="primary-button" type="submit"><Save size={16} /> {t('Save Result', 'ውጤት አስቀምጥ')}</button>
          </form>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span>{t('RESULTS', 'ውጤቶች')}</span><h2>{t('Performance Records', 'የአፈጻጸም መዝገቦች')}</h2></div></div>
          <div className="result-list">{grades.map(result => {
            const member = members.find(member => member.id === result.memberId)
            return <div className="result-row" key={result.id}><div><strong>{member?.fullName || 'Member'}</strong><span>{result.subject} • {result.assessment}</span></div><div className={`grade-badge ${result.status === 'Pass' ? 'pass' : 'fail'}`}>{result.grade}</div><strong>{result.percentage}%</strong><button onClick={() => remove(result.id)}><Trash2 size={15} /></button></div>
          })}</div>
          {!grades.length && <div className="empty-state"><GraduationCap size={30} /><p>{t('No results recorded yet', 'እስካሁን ውጤት አልተመዘገበም')}</p></div>}
        </section>
      </div>
    </div>
  )
}

function Reports({ members, attendance, grades, t }) {
  const exportCsv = () => {
    const header = ['Member ID','Full Name','Religion','Affiliation','Gender','Phone','Registration Date']
    const rows = members.map(member => [member.id, member.fullName, member.religion, member.affiliation || '', member.gender, member.phone, member.registrationDate])
    const csv = [header, ...rows].map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'religious-info-members.csv'
    link.click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="page">
      <PageHeading eyebrow={t('REPORTS', 'ሪፖርቶች')} title={t('System Reports', 'የስርዓት ሪፖርቶች')} actions={<button className="primary-button" onClick={exportCsv}><Download size={16} /> {t('Export CSV', 'CSV ላክ')}</button>} />
      <div className="report-grid">
        <div className="report-card"><Users size={23} /><span>{t('Total Members', 'ጠቅላላ አባላት')}</span><strong>{members.length}</strong></div>
        <div className="report-card"><CalendarDays size={23} /><span>{t('Attendance Records', 'የተሳትፎ መዝገቦች')}</span><strong>{attendance.length}</strong></div>
        <div className="report-card"><GraduationCap size={23} /><span>{t('Grade Records', 'የውጤት መዝገቦች')}</span><strong>{grades.length}</strong></div>
        <div className="report-card"><Church size={23} /><span>{t('Religious Categories', 'የሃይማኖት ምድቦች')}</span><strong>4</strong></div>
      </div>
      <section className="panel">
        <div className="panel-heading"><div><span>{t('MEMBER DISTRIBUTION', 'የአባላት ስርጭት')}</span><h2>{t('Religious Category Summary', 'የሃይማኖት ምድብ ማጠቃለያ')}</h2></div></div>
        <div className="report-table">{Object.entries(religionNames).map(([key, name]) => { const count = members.filter(member => member.religion === key).length; return <div key={key}><strong>{name}</strong><div className="progress"><span style={{ width: `${members.length ? count / members.length * 100 : 0}%` }} /></div><strong>{count}</strong></div> })}</div>
      </section>
    </div>
  )
}

function SettingsPage({ settings, setSettings, t, members, attendance, grades, setMembers, setAttendance, setGrades, language, setLanguage }) {
  const [organization, setOrganization] = useState(settings.organization)
  const [branch, setBranch] = useState(settings.branch)
  const [message, setMessage] = useState('')
  const fileRef = useRef(null)
  const save = event => {
    event.preventEventDefault?.()
    event.preventDefault()
    setSettings({ organization, branch })
    setMessage(t('Settings saved successfully.', 'ቅንብሮች በተሳካ ሁኔታ ተቀምጠዋል።'))
  }
  const exportBackup = () => {
    const backup = {
      version: 1,
      exportedAt: new Date().toISOString(),
      members,
      attendance,
      grades,
      settings,
      language,
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'religious-info-backup.json'
    link.click()
    URL.revokeObjectURL(url)
  }
  const importBackup = event => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const backup = JSON.parse(reader.result)
        if (backup.version !== 1 || !Array.isArray(backup.members) || !Array.isArray(backup.attendance) || !Array.isArray(backup.grades)) throw new Error('Invalid backup')
        setMembers(backup.members)
        setAttendance(backup.attendance)
        setGrades(backup.grades)
        if (backup.settings) setSettings(backup.settings)
        if (backup.language) setLanguage(backup.language)
        setMessage(t('Backup restored successfully.', 'መጠባበቂ በተሳካ ሁኔታ ተመልሷል።'))
      } catch {
        setMessage(t('Invalid or corrupted backup file.', 'የተበላሸ ወይም ልክ ያልሆነ መጠባበቂ ፋይል።'))
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }
  return (
    <div className="page">
      <PageHeading eyebrow={t('APPLICATION', 'መተግበሪያ')} title={t('Settings', 'ቅንብሮች')} />
      <div className="settings-grid">
        <section className="panel">
          <div className="panel-heading"><div><span>{t('GENERAL', 'አጠቃላይ')}</span><h2>{t('Organization Settings', 'የድርጅት ቅንብሮች')}</h2></div></div>
          <form className="settings-form" onSubmit={save}>
            <Field label={t('Organization Name', 'የድርጅት ስም')}><input value={organization} onChange={e => setOrganization(e.target.value)} /></Field>
            <Field label={t('Branch Name', 'የቅርንጫፍ ስም')}><input value={branch} onChange={e => setBranch(e.target.value)} /></Field>
            <button className="primary-button" type="submit"><Save size={16} /> {t('Save Settings', 'ቅንብሮችን አስቀምጥ')}</button>
          </form>
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span>{t('DATA MANAGEMENT', 'የውሂብ አስተዳደር')}</span><h2>{t('Backup & Restore', 'መጠባበቂ እና መመለስ')}</h2></div></div>
          <div className="backup-actions"><button onClick={exportBackup}><Download size={20} /><div><strong>{t('Export Backup', 'መጠባበቂ ላክ')}</strong><span>{t('Download all application data', 'ሁሉንም የመተግበሪያ ውሂብ አውርድ')}</span></div></button><button onClick={() => fileRef.current?.click()}><Upload size={20} /><div><strong>{t('Import Backup', 'መጠባበቂ አስገባ')}</strong><span>{t('Restore a JSON backup file', 'የJSON መጠባበቂ ፋይል መልስ')}</span></div></button><input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importBackup} /></div>
        </section>
      </div>
      {message && <div className="form-success settings-message">{message}</div>}
    </div>
  )
}

export default App
