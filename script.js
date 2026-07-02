/* ========== CONSTANTS & DATA ========== */
const KECAMATAN = ['Coblong','Sukajadi','Lengkong','Antapani','Buah Batu','Arcamanik','Bandung Kidul','Cicendo','Cibeunying Kaler','Cibeunying Kidul','Sumur Bandung','Andir','Kiaracondong','Batununggal','Regol','Bandung Wetan','Astanaanyar','Bojongloa Kaler','Bojongloa Kidul'];
const BANTUAN_TYPES = ['PKH','BPNT','Bantuan Pangan','Bantuan Pendidikan','Bantuan Lansia'];
const NAMA_DEPAN = ['Ahmad','Budi','Siti','Dewi','Rina','Hendra','Joko','Lina','Nur','Eko','Wati','Rudi','Sri','Agus','Tuti','Dian','Fajar','Yanti','Bambang','Surya','Ani','Putri','Rizal','Mega','Tono','Ratna','Wawan','Indah','Feri','Dedi'];
const NAMA_BELAKANG = ['Suryana','Wijaya','Rahayu','Kusuma','Hidayat','Permana','Setiawan','Lestari','Supriatna','Mulyadi','Fatimah','Sudrajat','Nugraha','Purnama','Siregar','Harahap','Syahputra','Simanjuntak','Manurung','Pardede','Rosalina','Kurniawan','Pratama','Santoso','Utami'];
const JALAN = ['Merdeka','Sukarno','Diponegoro','Ahmad Yani','Gatot Subroto','Asia Afrika','Braga','Cihampelas','Setiabudhi','Dago','Pasteur','Surapati','Buah Batu','Riau','Cimandiri'];
const AUDIT_USERS = ['Ahmad Suryana','Rina Wulandari','Budi Santoso','Dewi Kusuma','Hendra Pratama'];

function rand(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function pick(a){return a[rand(0,a.length-1)]}
function generateNIK(){return '32'+'73'+String(rand(1,30)).padStart(2,'0')+String(rand(1,12)).padStart(2,'0')+String(rand(0,99)).padStart(2,'0')+String(rand(1000,9999))}
function formatCurrency(v){return 'Rp '+Number(v).toLocaleString('id-ID')}
function statusBadgeClass(s){const m={'Layak':'layak','Tidak Layak':'tidak-layak','Verifikasi':'verifikasi','Aktif':'aktif','Nonaktif':'nonaktif','Perorangan':'perorangan','Perusahaan':'perusahaan','Pemerintah':'pemerintah','Yayasan':'yayasan'};return m[s]||'layak'}
function nowStr(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+':'+String(d.getSeconds()).padStart(2,'0')}

// Profil pengguna aktif
let currentUser = {
    nama:'Ahmad Suryana, S.Sos., M.Si.', nip:'197805152003121001',
    jabatan:'Kepala Bidang Data dan Informasi', email:'ahmad.suryana@dinsos.bandung.go.id',
    telp:'022-72705123', alamat:'Jl. Wastukencana No. 2, Bandung',
    role:'Administrator', sandi:'admin123'
};

// Generate penerima
let penerimaData=[];
for(let i=0;i<55;i++){penerimaData.push({id:i+1,nik:generateNIK(),nama:pick(NAMA_DEPAN)+' '+pick(NAMA_BELAKANG),alamat:'Jl. '+pick(JALAN)+' No. '+rand(1,200),kecamatan:pick(KECAMATAN),bantuan:pick(BANTUAN_TYPES),status:pick(['Layak','Layak','Layak','Verifikasi','Tidak Layak'])})}

// Generate donatur
const DONATUR_NAMA=['PT Talenta Mandiri','CV Sejahtera Abadi','Yayasan Peduli Sesama','PT Bank BJB Tbk','PT Telkom Indonesia','Bapak H. Dedi Mulyadi','Ibu Hj. Siti Aminah','PT Astra International','Yayasan Amal Bhakti','PT Unilever Indonesia','Bapak Dr. Ir. Rudiantara','CV Maju Bersama','PT Pertamina','Yayasan Karya Sosial','PT Sampoerna','Ibu Rina Kusuma','PT Indocement Tunggal Prakarsa','CV Karya Mandiri','PT PLN','Yayasan Dakta','Bapak Agus Salim','PT Semen Indonesia','CV Berkah Jaya','PT Kimia Farma'];
let donaturData=[];
for(let i=0;i<24;i++){donaturData.push({id:i+1,nama:DONATUR_NAMA[i]||pick(NAMA_DEPAN)+' '+pick(NAMA_BELAKANG),jenis:pick(['Perorangan','Perusahaan','Pemerintah','Yayasan']),kontak:'0'+rand(810,899)+String(rand(1000000,9999999)),alamat:'Jl. '+pick(JALAN)+' No. '+rand(1,100)+', Bandung',kontribusi:rand(5,500)*1000000,status:pick(['Aktif','Aktif','Aktif','Nonaktif'])})}

// Generate mitra
const MITRA_NAMA=['CV Logistik Nusantara','PT Distribusi Mandiri','Koperasi Sejahtera Bandung','CV Paket Cepat','PT Sarana Distribusi','CV Trans Bandung','PT Logistik Jaya','Koperasi Bhakti Warga','CV Mitra Distribusi','PT Kartini Sosial','CV Bantuan Express','PT Distribusi Utama','Koperasi Mitra Abadi','CV Kilat Kirim','PT Sosial Mandiri'];
let mitraData=[];
for(let i=0;i<15;i++){mitraData.push({id:i+1,nama:MITRA_NAMA[i],wilayah:pick(KECAMATAN)+', '+pick(KECAMATAN),kapasitas:rand(50,500)+' paket/bulan',kontak:pick(NAMA_DEPAN)+' '+pick(NAMA_BELAKANG),status:pick(['Aktif','Aktif','Aktif','Verifikasi','Nonaktif'])})}

// Generate audit
let auditData=[];
const AUDIT_MODULS=['Penerima Bantuan','Donatur','Mitra Penyalur','Pengguna','Laporan'];
const AUDIT_ACTIONS=['Tambah','Ubah','Hapus','Lihat','Export'];
for(let i=0;i<50;i++){const d=rand(1,28),h=rand(0,23),m=rand(0,59);auditData.push({id:i+1,user:pick(AUDIT_USERS),aksi:pick(AUDIT_ACTIONS),modul:pick(AUDIT_MODULS),waktu:'2025-06-'+String(d).padStart(2,'0')+' '+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0'),detail:pick(['Menambahkan data penerima baru','Memperbarui status kelayakan','Menghapus data duplikat','Mengubah informasi kontak','Mengunduh laporan bulanan','Menambahkan data donatur baru','Memverifikasi data mitra','Mengubah wilayah distribusi','Menambahkan user baru','Melihat detail penerima bantuan','Mengekspor data donatur ke PDF','Memperbarui data mitra penyalur','Mengubah role pengguna','Melihat audit trail','Menghapus data donatur nonaktif'])})}
auditData.sort((a,b)=>b.waktu.localeCompare(a.waktu));

// Users
let usersData=[
    {id:1,nama:'Ahmad Suryana, S.Sos., M.Si.',email:'ahmad.suryana@dinsos.bandung.go.id',role:'Admin',status:'Aktif'},
    {id:2,nama:'Rina Wulandari, S.Kom.',email:'rina.wulandari@dinsos.bandung.go.id',role:'Operator Bidang',status:'Aktif'},
    {id:3,nama:'Budi Santoso',email:'budi.santoso@dinsos.bandung.go.id',role:'Operator Bidang',status:'Aktif'},
    {id:4,nama:'Dewi Kusuma Ayu, S.Sos.',email:'dewi.kusuma@dinsos.bandung.go.id',role:'Pimpinan',status:'Aktif'},
    {id:5,nama:'Hendra Pratama',email:'hendra.pratama@dinsos.bandung.go.id',role:'Operator Bidang',status:'Aktif'},
    {id:6,nama:'Siti Nurhaliza',email:'siti.nurhaliza@dinsos.bandung.go.id',role:'Operator Bidang',status:'Nonaktif'},
    {id:7,nama:'Dr. Ir. Eko Prasetyo, M.T.',email:'eko.prasetyo@dinsos.bandung.go.id',role:'Pimpinan',status:'Aktif'},
    {id:8,nama:'Tuti Wulandari',email:'tuti.wulandari@dinsos.bandung.go.id',role:'Admin',status:'Aktif'},
    {id:9,nama:'Agus Riyanto',email:'agus.riyanto@dinsos.bandung.go.id',role:'Operator Bidang',status:'Aktif'},
    {id:10,nama:'Lina Marlina, S.E.',email:'lina.marlina@dinsos.bandung.go.id',role:'Pimpinan',status:'Nonaktif'}
];

// Notifikasi
let notifications=[
    {id:1,icon:'fa-plus',iconBg:'rgba(0,168,107,0.1)',iconColor:'var(--success)',text:'Data penerima baru ditambahkan oleh Rina Wulandari',time:'5 menit lalu',unread:true},
    {id:2,icon:'fa-pen',iconBg:'rgba(25,118,210,0.1)',iconColor:'var(--secondary)',text:'Data donatur PT Talenta Mandiri diperbarui',time:'23 menit lalu',unread:true},
    {id:3,icon:'fa-exclamation',iconBg:'rgba(220,38,38,0.1)',iconColor:'var(--danger)',text:'3 data mitra memerlukan validasi ulang',time:'1 jam lalu',unread:true},
    {id:4,icon:'fa-file-alt',iconBg:'rgba(245,158,11,0.1)',iconColor:'var(--warning)',text:'Laporan bulanan Juni 2025 siap diunduh',time:'2 jam lalu',unread:false},
    {id:5,icon:'fa-user-plus',iconBg:'rgba(0,168,107,0.1)',iconColor:'var(--success)',text:'User baru Agus Riyanto telah didaftarkan',time:'3 jam lalu',unread:false},
];

const PAGE_SIZE=10;
let currentPages={penerima:1,donatur:1,mitra:1,audit:1,users:1};
let pendingDelete=null;
let chartInstances={};

/* ========== NAVIGATION ========== */
function navigateTo(page){
    document.querySelectorAll('.page-section').forEach(s=>s.classList.remove('active'));
    document.querySelectorAll('.nav-item[data-page]').forEach(n=>n.classList.remove('active'));
    const sec=document.getElementById('page-'+page);
    if(sec)sec.classList.add('active');
    const nav=document.querySelector(`.nav-item[data-page="${page}"]`);
    if(nav)nav.classList.add('active');
    closeDropdowns();
    if(page==='penerima')renderPenerimaTable();
    if(page==='donatur')renderDonaturTable();
    if(page==='mitra')renderMitraTable();
    if(page==='audit')renderAuditTable();
    if(page==='users')renderUsersTable();
    if(page==='laporan')generateReport();
    if(page==='profile')renderProfile();
    if(page==='dashboard')renderDashboard();
    document.getElementById('sidebar').classList.remove('mobile-open');
    window.scrollTo(0,0);
}

function toggleSidebar(){const sb=document.getElementById('sidebar');if(window.innerWidth<=768){sb.classList.toggle('mobile-open')}else{sb.classList.toggle('collapsed')}}
function toggleNotif(){document.getElementById('notifDropdown').classList.toggle('show');document.getElementById('userDropdown').classList.remove('show')}
function toggleUserMenu(){document.getElementById('userDropdown').classList.toggle('show');document.getElementById('notifDropdown').classList.remove('show')}
function closeDropdowns(){document.getElementById('notifDropdown').classList.remove('show');document.getElementById('userDropdown').classList.remove('show')}
document.addEventListener('click',function(e){if(!e.target.closest('.topbar-btn')&&!e.target.closest('.notif-dropdown'))document.getElementById('notifDropdown').classList.remove('show');if(!e.target.closest('.topbar-user')&&!e.target.closest('.user-dropdown'))document.getElementById('userDropdown').classList.remove('show')});

/* ========== LOGIN ========== */
function handleLogin(e){
    e.preventDefault();
    const email=document.getElementById('loginEmail').value.trim();
    const pass=document.getElementById('loginPassword').value;
    const btn=document.getElementById('loginBtn');
    const errBox=document.getElementById('loginError');
    // Validasi
    if(!email||!pass){errBox.querySelector('span').textContent='Email dan kata sandi wajib diisi';errBox.classList.add('show');return false}
    if(!email.includes('@')){errBox.querySelector('span').textContent='Format email tidak valid';errBox.classList.add('show');return false}
    // Simulasi loading
    btn.disabled=true;btn.innerHTML='<i class="fas fa-spinner fa-spin"></i>&nbsp; Memproses...';
    errBox.classList.remove('show');
    setTimeout(()=>{
        // Cek kredensial demo
        if(email==='admin@dinsos.bandung.go.id'&&pass==='admin123'){
            if(document.getElementById('rememberMe').checked){localStorage.setItem('simadu_remember','1');localStorage.setItem('simadu_email',email)}
            else{localStorage.removeItem('simadu_remember');localStorage.removeItem('simadu_email')}
            localStorage.setItem('simadu_logged','1');
            document.getElementById('loginPage').style.display='none';
            document.getElementById('appShell').style.display='block';
            initApp();
            showToast('Berhasil masuk ke sistem SIMADU-DINSOS','success');
            addAuditEntry(currentUser.nama.split(',')[0],'Lihat','Sistem','Berhasil login ke sistem');
        }else{
            errBox.querySelector('span').textContent='Email atau kata sandi salah. Gunakan: admin@dinsos.bandung.go.id / admin123';
            errBox.classList.add('show');
        }
        btn.disabled=false;btn.innerHTML='<i class="fas fa-sign-in-alt"></i>&nbsp; Masuk ke Sistem';
    },1200);
    return false;
}

function handleLogout(){
    addAuditEntry(currentUser.nama.split(',')[0],'Lihat','Sistem','Logout dari sistem');
    localStorage.removeItem('simadu_logged');
    document.getElementById('appShell').style.display='none';
    document.getElementById('loginPage').style.display='flex';
    document.getElementById('loginPassword').value='';
    showToast('Anda telah keluar dari sistem','info');
}

function togglePasswordVisibility(){
    const inp=document.getElementById('loginPassword');
    const btn=document.getElementById('togglePwBtn');
    if(inp.type==='password'){inp.type='text';btn.innerHTML='<i class="fas fa-eye-slash"></i>'}
    else{inp.type='password';btn.innerHTML='<i class="fas fa-eye"></i>'}
}

function openLupaSandiModal(){
    document.getElementById('fLupaEmail').value=document.getElementById('loginEmail').value||'';
    document.getElementById('fgLupaEmail').classList.remove('has-error');
    openModal('lupaSandiModal');
}

function submitLupaSandi(){
    const email=document.getElementById('fLupaEmail').value.trim();
    if(!email||!email.includes('@')){document.getElementById('fgLupaEmail').classList.add('has-error');return}
    document.getElementById('fgLupaEmail').classList.remove('has-error');
    closeModal('lupaSandiModal');
    showToast('Tautan reset kata sandi telah dikirim ke '+email+'. Silakan cek inbox email Anda.','success');
}

/* ========== TOAST ========== */
function showToast(msg,type='info'){
    const c=document.getElementById('toastContainer');
    const icons={success:'fa-check-circle',error:'fa-times-circle',warning:'fa-exclamation-triangle',info:'fa-info-circle'};
    const t=document.createElement('div');t.className='toast '+type;
    t.innerHTML=`<i class="fas ${icons[type]}"></i><span>${msg}</span>`;
    c.appendChild(t);
    setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(40px)';t.style.transition='0.3s';setTimeout(()=>t.remove(),300)},4000);
}

/* ========== MODAL ========== */
function openModal(id){document.getElementById(id).classList.add('show')}
function closeModal(id){document.getElementById(id).classList.remove('show')}

/* ========== CONFIRM ========== */
function showConfirm(text,cb){pendingDelete=cb;document.getElementById('confirmText').textContent=text;document.getElementById('confirmDialog').classList.add('show')}
function closeConfirm(){document.getElementById('confirmDialog').classList.remove('show');pendingDelete=null}
function confirmAction(){if(pendingDelete)pendingDelete();closeConfirm()}

/* ========== GLOBAL SEARCH ========== */
function handleGlobalSearch(q){
    const dd=document.getElementById('searchResults');
    if(!q||q.length<2){dd.classList.remove('show');return}
    q=q.toLowerCase();
    let html='';
    // Cari penerima
    const cp=penerimaData.filter(p=>p.nik.includes(q)||p.nama.toLowerCase().includes(q)).slice(0,3);
    if(cp.length){html+=`<div class="search-result-category">Penerima Bantuan</div>`;cp.forEach(p=>{html+=`<div class="search-result-item" onclick="navigateTo('penerima');document.getElementById('searchPenerima').value='${p.nama}';renderPenerimaTable();closeGlobalSearch()"><div class="sr-icon" style="background:rgba(15,76,129,0.1);color:var(--primary)"><i class="fas fa-user"></i></div><div><div class="sr-text">${p.nama}</div><div class="sr-sub">${p.nik} &bull; ${p.kecamatan}</div></div></div>`})}
    // Cari donatur
    const cd=donaturData.filter(d=>d.nama.toLowerCase().includes(q)).slice(0,3);
    if(cd.length){html+=`<div class="search-result-category">Donatur</div>`;cd.forEach(d=>{html+=`<div class="search-result-item" onclick="navigateTo('donatur');document.getElementById('searchDonatur').value='${d.nama}';renderDonaturTable();closeGlobalSearch()"><div class="sr-icon" style="background:rgba(0,168,107,0.1);color:var(--success)"><i class="fas fa-hand-holding-heart"></i></div><div><div class="sr-text">${d.nama}</div><div class="sr-sub">${d.jenis} &bull; ${formatCurrency(d.kontribusi)}</div></div></div>`})}
    // Cari mitra
    const cm=mitraData.filter(m=>m.nama.toLowerCase().includes(q)).slice(0,3);
    if(cm.length){html+=`<div class="search-result-category">Mitra Penyalur</div>`;cm.forEach(m=>{html+=`<div class="search-result-item" onclick="navigateTo('mitra');document.getElementById('searchMitra').value='${m.nama}';renderMitraTable();closeGlobalSearch()"><div class="sr-icon" style="background:rgba(245,158,11,0.1);color:var(--warning)"><i class="fas fa-truck-loading"></i></div><div><div class="sr-text">${m.nama}</div><div class="sr-sub">${m.wilayah}</div></div></div>`})}
    if(!html)html='<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px">Tidak ada hasil untuk "'+q+'"</div>';
    dd.innerHTML=html;dd.classList.add('show');
}
function closeGlobalSearch(){document.getElementById('searchResults').classList.remove('show');document.getElementById('globalSearch').value=''}

/* ========== NOTIFIKASI ========== */
function renderNotifications(){
    const list=document.getElementById('notifList');
    list.innerHTML=notifications.map(n=>`<div class="notif-item${n.unread?' unread':''}" onclick="handleNotifClick(${n.id})"><div class="ni-icon" style="background:${n.iconBg};color:${n.iconColor}"><i class="fas ${n.icon}"></i></div><div><div class="ni-text">${n.text}</div><div class="ni-time">${n.time}</div></div></div>`).join('');
    const unread=notifications.filter(n=>n.unread).length;
    document.getElementById('notifBadge').style.display=unread?'block':'none';
}
function markAllRead(){notifications.forEach(n=>n.unread=false);renderNotifications();showToast('Semua notifikasi ditandai sudah dibaca','info')}
function handleNotifClick(id){const n=notifications.find(x=>x.id===id);if(n){n.unread=false;renderNotifications();showToast(n.text,'info')}}

/* ========== DARK MODE ========== */
function toggleDarkMode(on){
    document.documentElement.classList.toggle('dark-mode',on);
    localStorage.setItem('simadu_dark',on?'1':'0');
    // Re-render chart dengan warna yang sesuai
    if(document.getElementById('page-dashboard').classList.contains('active'))renderDashboard();
}

/* ========== PROFIL ========== */
function renderProfile(){
    document.getElementById('profileAvatar').textContent=currentUser.nama.split(' ').map(w=>w[0]).join('').substring(0,2);
    document.getElementById('profileName').textContent=currentUser.nama;
    document.getElementById('profileRole').textContent=currentUser.role+' \u2022 Dinas Sosial Kota Bandung';
    document.getElementById('profRoleBadge').textContent=currentUser.role;
    document.getElementById('profLastLogin').textContent=nowStr().substring(0,16);
    const fields=[
        ['Nama Lengkap',currentUser.nama],['NIP',currentUser.nip],['Jabatan',currentUser.jabatan],
        ['Email',currentUser.email],['Telepon',currentUser.telp],['Alamat Kantor',currentUser.alamat]
    ];
    document.getElementById('profileInfoFields').innerHTML=fields.map(f=>`<div class="profile-field"><span class="pf-label">${f[0]}</span><span class="pf-value">${f[1]}</span></div>`).join('');
    // Statistik aktivitas
    const today=nowStr().substring(0,10);
    const actToday=auditData.filter(a=>a.waktu.startsWith(today)).length;
    document.getElementById('profActToday').textContent=actToday+' aktivitas';
    document.getElementById('profActWeek').textContent=rand(80,200)+' aktivitas';
    document.getElementById('profActMonth').textContent=rand(300,800)+' aktivitas';
    document.getElementById('profActTotal').textContent=auditData.length+' aktivitas';
}

function openEditProfileModal(){
    document.getElementById('fProfNama').value=currentUser.nama;
    document.getElementById('fProfNIP').value=currentUser.nip;
    document.getElementById('fProfJabatan').value=currentUser.jabatan;
    document.getElementById('fProfEmail').value=currentUser.email;
    document.getElementById('fProfTelp').value=currentUser.telp;
    document.getElementById('fProfAlamat').value=currentUser.alamat;
    openModal('editProfileModal');
}

function saveProfile(){
    currentUser.nama=document.getElementById('fProfNama').value||currentUser.nama;
    currentUser.nip=document.getElementById('fProfNIP').value||currentUser.nip;
    currentUser.jabatan=document.getElementById('fProfJabatan').value||currentUser.jabatan;
    currentUser.email=document.getElementById('fProfEmail').value||currentUser.email;
    currentUser.telp=document.getElementById('fProfTelp').value||currentUser.telp;
    currentUser.alamat=document.getElementById('fProfAlamat').value||currentUser.alamat;
    // Update topbar
    document.getElementById('topbarUserName').textContent=currentUser.nama.split(',')[0];
    document.getElementById('topbarAvatar').textContent=currentUser.nama.split(' ').map(w=>w[0]).join('').substring(0,2);
    closeModal('editProfileModal');
    renderProfile();
    addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Profil','Memperbarui data profil');
    showToast('Profil berhasil diperbarui','success');
}

function openUbahSandiModal(){
    document.getElementById('fSandiLama').value='';document.getElementById('fSandiBaru').value='';document.getElementById('fSandiKonfirm').value='';
    ['fgSandiLama','fgSandiBaru','fgSandiKonfirm'].forEach(id=>document.getElementById(id).classList.remove('has-error'));
    openModal('ubahSandiModal');
}

function submitUbahSandi(){
    const lama=document.getElementById('fSandiLama').value;
    const baru=document.getElementById('fSandiBaru').value;
    const konfirm=document.getElementById('fSandiKonfirm').value;
    let valid=true;
    if(lama!==currentUser.sandi){document.getElementById('fgSandiLama').classList.add('has-error');valid=false}else{document.getElementById('fgSandiLama').classList.remove('has-error')}
    if(baru.length<6){document.getElementById('fgSandiBaru').classList.add('has-error');valid=false}else{document.getElementById('fgSandiBaru').classList.remove('has-error')}
    if(baru!==konfirm){document.getElementById('fgSandiKonfirm').classList.add('has-error');valid=false}else{document.getElementById('fgSandiKonfirm').classList.remove('has-error')}
    if(!valid)return;
    currentUser.sandi=baru;
    closeModal('ubahSandiModal');
    addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Profil','Mengubah kata sandi');
    showToast('Kata sandi berhasil diubah','success');
}

function saveSetting(key,val){
    localStorage.setItem('simadu_'+key,val?'1':'0');
    showToast('Pengaturan berhasil disimpan','success');
}

/* ========== EXPORT PDF (REAL) ========== */
function exportPDF(type){
    const {jsPDF}=window.jspdf;
    const doc=new jsPDF('l','mm','a4');
    const now=new Date();
    const tanggal=now.toLocaleDateString('id-ID',{day:'2-digit',month:'long',year:'numeric'});
    const jam=now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});

    // Header
    doc.setFillColor(15,76,129);
    doc.rect(0,0,297,28,'F');
    doc.setTextColor(255,255,255);
    doc.setFontSize(16);
    doc.setFont(undefined,'bold');
    doc.text('SIMADU-DINSOS',14,13);
    doc.setFontSize(9);
    doc.setFont(undefined,'normal');
    doc.text('Sistem Informasi Master Data Penerima, Donatur, dan Mitra Penyalur',14,20);
    doc.text('Dinas Sosial Kota Bandung',14,25);
    doc.setFontSize(9);
    doc.text('Dicetak: '+tanggal+' '+jam,200,13);
    doc.text('Oleh: '+currentUser.nama.split(',')[0],200,20);

    doc.setTextColor(0,0,0);
    let yPos=38;

    if(type==='penerima'){
        doc.setFontSize(13);doc.setFont(undefined,'bold');
        doc.text('LAPORAN DATA PENERIMA BANTUAN SOSIAL',14,yPos);yPos+=8;
        doc.setFontSize(9);doc.setFont(undefined,'normal');
        doc.text('Total Data: '+penerimaData.length+' penerima',14,yPos);yPos+=6;
        const head=[['No','NIK','Nama Lengkap','Alamat','Kecamatan','Jenis Bantuan','Status']];
        const body=penerimaData.map((p,i)=>[i+1,p.nik,p.nama,p.alamat,p.kecamatan,p.bantuan,p.status]);
        doc.autoTable({startY:yPos,head:head,body:body,theme:'grid',headStyles:{fillColor:[15,76,129],textColor:255,fontSize:8,fontStyle:'bold'},bodyStyles:{fontSize:7,cellPadding:2},columnStyles:{0:{cellWidth:10},1:{cellWidth:30},2:{cellWidth:35},3:{cellWidth:65},4:{cellWidth:28},5:{cellWidth:28},6:{cellWidth:20}},alternateRowStyles:{fillColor:[244,247,251]},margin:{left:14,right:14}});
    }else if(type==='donatur'){
        doc.setFontSize(13);doc.setFont(undefined,'bold');
        doc.text('LAPORAN DATA DONATUR BANTUAN SOSIAL',14,yPos);yPos+=8;
        doc.setFontSize(9);doc.setFont(undefined,'normal');
        doc.text('Total Data: '+donaturData.length+' donatur',14,yPos);yPos+=6;
        const head=[['No','Nama Donatur','Jenis','Kontak','Alamat','Total Kontribusi','Status']];
        const body=donaturData.map((d,i)=>[i+1,d.nama,d.jenis,d.kontak,d.alamat,formatCurrency(d.kontribusi),d.status]);
        doc.autoTable({startY:yPos,head:head,body:body,theme:'grid',headStyles:{fillColor:[15,76,129],textColor:255,fontSize:8,fontStyle:'bold'},bodyStyles:{fontSize:7,cellPadding:2},columnStyles:{0:{cellWidth:10},1:{cellWidth:42},2:{cellWidth:22},3:{cellWidth:26},4:{cellWidth:65},5:{cellWidth:30},6:{cellWidth:18}},alternateRowStyles:{fillColor:[244,247,251]},margin:{left:14,right:14}});
    }else if(type==='mitra'){
        doc.setFontSize(13);doc.setFont(undefined,'bold');
        doc.text('LAPORAN DATA MITRA PENYALUR',14,yPos);yPos+=8;
        doc.setFontSize(9);doc.setFont(undefined,'normal');
        doc.text('Total Data: '+mitraData.length+' mitra',14,yPos);yPos+=6;
        const head=[['No','Nama Mitra','Wilayah Distribusi','Kapasitas','Kontak Person','Status']];
        const body=mitraData.map((m,i)=>[i+1,m.nama,m.wilayah,m.kapasitas,m.kontak,m.status]);
        doc.autoTable({startY:yPos,head:head,body:body,theme:'grid',headStyles:{fillColor:[15,76,129],textColor:255,fontSize:8,fontStyle:'bold'},bodyStyles:{fontSize:8,cellPadding:3},alternateRowStyles:{fillColor:[244,247,251]},margin:{left:14,right:14}});
    }else if(type==='audit'){
        doc.setFontSize(13);doc.setFont(undefined,'bold');
        doc.text('LAPORAN AUDIT TRAIL',14,yPos);yPos+=8;
        doc.setFontSize(9);doc.setFont(undefined,'normal');
        doc.text('Total Data: '+auditData.length+' log aktivitas',14,yPos);yPos+=6;
        const head=[['No','Pengguna','Aktivitas','Modul','Waktu','Detail']];
        const body=auditData.map((a,i)=>[i+1,a.user,a.aksi,a.modul,a.waktu,a.detail]);
        doc.autoTable({startY:yPos,head:head,body:body,theme:'grid',headStyles:{fillColor:[15,76,129],textColor:255,fontSize:8,fontStyle:'bold'},bodyStyles:{fontSize:7,cellPadding:2},columnStyles:{0:{cellWidth:10},1:{cellWidth:30},2:{cellWidth:20},3:{cellWidth:30},4:{cellWidth:35},5:{cellWidth:80}},alternateRowStyles:{fillColor:[244,247,251]},margin:{left:14,right:14}});
    }else if(type==='laporan'){
        doc.setFontSize(13);doc.setFont(undefined,'bold');
        doc.text('LAPORAN REKAPITULASI BANTUAN SOSIAL KOTA BANDUNG',14,yPos);yPos+=10;
        doc.setFontSize(10);doc.setFont(undefined,'bold');
        doc.text('Ringkasan',14,yPos);yPos+=7;
        doc.setFontSize(9);doc.setFont(undefined,'normal');
        const layak=penerimaData.filter(p=>p.status==='Layak').length;
        const totalDonasi=donaturData.reduce((s,d)=>s+d.kontribusi,0);
        doc.text('Total Penerima: '+penerimaData.length+' (Layak: '+layak+', Verifikasi: '+penerimaData.filter(p=>p.status==='Verifikasi').length+', Tidak Layak: '+penerimaData.filter(p=>p.status==='Tidak Layak').length+')',14,yPos);yPos+=6;
        doc.text('Total Donatur: '+donaturData.length+' | Total Donasi: '+formatCurrency(totalDonasi),14,yPos);yPos+=6;
        doc.text('Total Mitra Penyalur: '+mitraData.length+' (Aktif: '+mitraData.filter(m=>m.status==='Aktif').length+')',14,yPos);yPos+=10;
        // Tabel penerima per kecamatan
        doc.setFontSize(10);doc.setFont(undefined,'bold');
        doc.text('Rekap Penerima per Kecamatan',14,yPos);yPos+=6;
        const kecCount={};penerimaData.forEach(p=>{kecCount[p.kecamatan]=(kecCount[p.kecamatan]||0)+1});
        const sortedKec=Object.entries(kecCount).sort((a,b)=>b[1]-a[1]);
        doc.autoTable({startY:yPos,head:[['Kecamatan','Jumlah Penerima']],body:sortedKec,theme:'grid',headStyles:{fillColor:[15,76,129],textColor:255,fontSize:9},bodyStyles:{fontSize:9},alternateRowStyles:{fillColor:[244,247,251]},margin:{left:14,right:14}});
    }

    // Footer
    const pageCount=doc.internal.getNumberOfPages();
    for(let i=1;i<=pageCount;i++){
        doc.setPage(i);
        doc.setFontSize(8);doc.setTextColor(150,150,150);
        doc.text('SIMADU-DINSOS \u00A9 2025 Dinas Sosial Kota Bandung | Halaman '+i+' dari '+pageCount,14,200);
        doc.text('Dokumen ini dicetak secara otomatis oleh sistem dan sah tanpa tanda tangan.',14,205);
    }

    const fileName='SIMADU_'+type.toUpperCase()+'_'+now.getFullYear()+String(now.getMonth()+1).padStart(2,'0')+String(now.getDate()).padStart(2,'0')+'.pdf';
    doc.save(fileName);
    addAuditEntry(currentUser.nama.split(',')[0],'Export',type==='laporan'?'Laporan':type.charAt(0).toUpperCase()+type.slice(1),'Mengekspor data ke PDF: '+fileName);
    showToast('File PDF berhasil diunduh: '+fileName,'success');
}

/* ========== AUDIT HELPER ========== */
function addAuditEntry(user,aksi,modul,detail){
    auditData.unshift({id:auditData.length+1,user:user,aksi:aksi,modul:modul,waktu:nowStr(),detail:detail});
}

/* ========== PAGINATION ========== */
function renderPagination(cid,total,cur,tp,onPageChange){
    const c=document.getElementById(cid);
    const s=(cur-1)*PAGE_SIZE+1;const e=Math.min(cur*PAGE_SIZE,total);
    let b='';
    b+=`<button class="page-btn" ${cur<=1?'disabled':''}><i class="fas fa-chevron-left"></i></button>`;
    let sp=Math.max(1,cur-2),ep=Math.min(tp,sp+4);if(ep-sp<4)sp=Math.max(1,ep-4);
    for(let p=sp;p<=ep;p++)b+=`<button class="page-btn ${p===cur?'active':''}">${p}</button>`;
    b+=`<button class="page-btn" ${cur>=tp?'disabled':''}><i class="fas fa-chevron-right"></i></button>`;
    c.innerHTML=`<div class="pagination-info">Menampilkan ${total?s:0}-${e} dari ${total} data</div><div class="pagination-btns">${b}</div>`;
    c.querySelectorAll('.page-btn').forEach(btn=>{
        btn.addEventListener('click',function(){
            if(this.querySelector('.fa-chevron-left')){if(cur>1)onPageChange(cur-1)}
            else if(this.querySelector('.fa-chevron-right')){if(cur<tp)onPageChange(cur+1)}
            else{const p=parseInt(this.textContent.trim());if(p&&p!==cur)onPageChange(p)}
        });
    });
}

/* ========== DASHBOARD ========== */
function renderDashboard(){
    document.getElementById('kpiPenerima').textContent=penerimaData.length.toLocaleString('id-ID');
    document.getElementById('kpiDonatur').textContent=donaturData.filter(d=>d.status==='Aktif').length;
    document.getElementById('kpiMitra').textContent=mitraData.length;
    document.getElementById('kpiAktivitas').textContent=auditData.filter(a=>a.waktu.startsWith(nowStr().substring(0,10))).length;
    // Stat bars
    const banCounts={};BANTUAN_TYPES.forEach(b=>banCounts[b]=0);penerimaData.forEach(p=>banCounts[p.bantuan]=(banCounts[p.bantuan]||0)+1);
    const maxBan=Math.max(...Object.values(banCounts),1);
    document.getElementById('statBantuan').innerHTML=BANTUAN_TYPES.map(b=>`<div class="stat-bar"><span class="bar-label">${b}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(banCounts[b]/maxBan*100)}%;background:var(--primary)"></div></div><span class="bar-val">${banCounts[b]}</span></div>`).join('');
    const mitStatus={};mitraData.forEach(m=>{mitStatus[m.status]=(mitStatus[m.status]||0)+1});const maxMit=Math.max(...Object.values(mitStatus),1);
    document.getElementById('statMitra').innerHTML=Object.entries(mitStatus).map(([k,v])=>`<div class="stat-bar"><span class="bar-label">${k}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.round(v/maxMit*100)}%;background:${k==='Aktif'?'var(--success)':k==='Verifikasi'?'var(--warning)':'var(--danger)'}"></div></div><span class="bar-val">${v}</span></div>`).join('');
    document.getElementById('statSistem').innerHTML=`<div class="stat-bar"><span class="bar-label">Uptime</span><div class="bar-track"><div class="bar-fill" style="width:99.8%;background:var(--success)"></div></div><span class="bar-val">99.8%</span></div><div class="stat-bar"><span class="bar-label">Storage</span><div class="bar-track"><div class="bar-fill" style="width:62%;background:var(--secondary)"></div></div><span class="bar-val">62%</span></div><div class="stat-bar"><span class="bar-label">Response</span><div class="bar-track"><div class="bar-fill" style="width:40%;background:var(--primary)"></div></div><span class="bar-val">94ms</span></div>`;
    // Activities
    renderActivityList();
    // Charts - destroy existing
    Object.keys(chartInstances).forEach(k=>{if(chartInstances[k]){chartInstances[k].destroy();chartInstances[k]=null}});
    const txtCol=getComputedStyle(document.documentElement).getPropertyValue('--text-secondary').trim()||'#6B7280';
    const gridCol=getComputedStyle(document.documentElement).getPropertyValue('--border').trim()||'#E5E7EB';
    const kecLabels=KECAMATAN.slice(0,12);const kecDataV=kecLabels.map(k=>penerimaData.filter(p=>p.kecamatan===k).length);
    chartInstances.kec=new Chart(document.getElementById('chartKecamatan').getContext('2d'),{type:'bar',data:{labels:kecLabels,datasets:[{label:'Jumlah Penerima',data:kecDataV,backgroundColor:'rgba(15,76,129,0.75)',borderRadius:6,barThickness:24}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,grid:{color:gridCol},ticks:{color:txtCol,font:{size:11}}},x:{grid:{display:false},ticks:{color:txtCol,font:{size:9},maxRotation:45}}}}});
    const lc=penerimaData.filter(p=>p.status==='Layak').length,vc=penerimaData.filter(p=>p.status==='Verifikasi').length,tc=penerimaData.filter(p=>p.status==='Tidak Layak').length;
    chartInstances.kel=new Chart(document.getElementById('chartKelayakan').getContext('2d'),{type:'doughnut',data:{labels:['Layak','Verifikasi','Tidak Layak'],datasets:[{data:[lc,vc,tc],backgroundColor:['#00A86B','#F59E0B','#DC2626'],borderWidth:0,spacing:4}]},options:{responsive:true,maintainAspectRatio:false,cutout:'65%',plugins:{legend:{position:'bottom',labels:{padding:16,usePointStyle:true,pointStyleWidth:10,font:{size:12},color:txtCol}}}}});
    chartInstances.bul=new Chart(document.getElementById('chartBulanan').getContext('2d'),{type:'line',data:{labels:['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'],datasets:[{label:'Penerima Baru',data:[320,410,380,520,490,610,580,640,710,680,750,820],borderColor:'#0F4C81',backgroundColor:'rgba(15,76,129,0.08)',fill:true,tension:0.4,pointRadius:4,pointBackgroundColor:'#0F4C81'},{label:'Distribusi',data:[280,350,310,440,420,530,500,560,620,590,650,710],borderColor:'#00A86B',backgroundColor:'rgba(0,168,107,0.08)',fill:true,tension:0.4,pointRadius:4,pointBackgroundColor:'#00A86B'}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{usePointStyle:true,padding:16,font:{size:12},color:txtCol}}},scales:{y:{beginAtZero:true,grid:{color:gridCol},ticks:{color:txtCol}},x:{grid:{display:false},ticks:{color:txtCol}}}}});
}

function renderActivityList(){
    const list=document.getElementById('activityList');
    const acts=auditData.slice(0,8).map(a=>({icon:{Tambah:'add',Ubah:'edit',Hapus:'delete',Lihat:'view',Export:'view'}[a.aksi]||'view',fa:{Tambah:'fa-plus',Ubah:'fa-pen',Hapus:'fa-trash',Lihat:'fa-eye',Export:'fa-download'}[a.aksi]||'fa-eye',text:a.user+' — '+a.detail,time:a.waktu.substring(5)}));
    list.innerHTML=acts.map(a=>`<div class="activity-item"><div class="activity-icon ${a.icon}"><i class="fas ${a.fa}"></i></div><div><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div></div>`).join('');
}

/* ========== PENERIMA ========== */
function getFilteredPenerima(){
    const kec=document.getElementById('filterKecPenerima').value;
    const ban=document.getElementById('filterBantuan').value;
    const sts=document.getElementById('filterStatusPenerima').value;
    const q=document.getElementById('searchPenerima').value.toLowerCase();
    return penerimaData.filter(p=>{if(kec&&p.kecamatan!==kec)return false;if(ban&&p.bantuan!==ban)return false;if(sts&&p.status!==sts)return false;if(q&&!p.nik.includes(q)&&!p.nama.toLowerCase().includes(q))return false;return true});
}
function renderPenerimaTable(){
    const f=getFilteredPenerima();const tp=Math.max(1,Math.ceil(f.length/PAGE_SIZE));
    currentPages.penerima=Math.min(currentPages.penerima,tp);
    const s=(currentPages.penerima-1)*PAGE_SIZE;const d=f.slice(s,s+PAGE_SIZE);
    document.getElementById('penerimaTableBody').innerHTML=d.map((p,i)=>`<tr><td>${s+i+1}</td><td style="font-family:monospace;font-size:12px">${p.nik}</td><td><strong>${p.nama}</strong></td><td style="max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${p.alamat}">${p.alamat}</td><td>${p.kecamatan}</td><td>${p.bantuan}</td><td><span class="status-badge ${statusBadgeClass(p.status)}">${p.status}</span></td><td><div class="action-btns"><button class="btn btn-icon btn-outline btn-sm" title="Detail" onclick="detailPenerima(${p.id})"><i class="fas fa-eye"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Edit" onclick="editPenerima(${p.id})"><i class="fas fa-pen"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Hapus" style="color:var(--danger);border-color:var(--danger)" onclick="deletePenerima(${p.id})"><i class="fas fa-trash"></i></button></div></td></tr>`).join('');
    renderPagination('penerimaPagination',f.length,currentPages.penerima,tp,p=>{currentPages.penerima=p;renderPenerimaTable()});
}
function openPenerimaModal(data=null){
    ['fgNIK','fgNama','fgAlamat'].forEach(id=>document.getElementById(id).classList.remove('has-error'));
    document.getElementById('penerimaEditId').value=data?data.id:'';
    document.getElementById('penerimaModalTitle').textContent=data?'Edit Penerima Bantuan':'Tambah Penerima Bantuan';
    document.getElementById('fNIK').value=data?data.nik:'';document.getElementById('fNama').value=data?data.nama:'';
    document.getElementById('fAlamat').value=data?data.alamat:'';document.getElementById('fKecamatan').value=data?data.kecamatan:KECAMATAN[0];
    document.getElementById('fBantuan').value=data?data.bantuan:BANTUAN_TYPES[0];document.getElementById('fStatusPenerima').value=data?data.status:'Layak';
    openModal('penerimaModal');
}
function editPenerima(id){const p=penerimaData.find(x=>x.id===id);if(p)openPenerimaModal(p)}
function savePenerima(){
    const eid=document.getElementById('penerimaEditId').value;
    const obj={nik:document.getElementById('fNIK').value.trim(),nama:document.getElementById('fNama').value.trim(),alamat:document.getElementById('fAlamat').value.trim(),kecamatan:document.getElementById('fKecamatan').value,bantuan:document.getElementById('fBantuan').value,status:document.getElementById('fStatusPenerima').value};
    let valid=true;
    if(!obj.nik||obj.nik.length!==16||!/^\d+$/.test(obj.nik)){document.getElementById('fgNIK').classList.add('has-error');valid=false}else{document.getElementById('fgNIK').classList.remove('has-error')}
    if(!obj.nama){document.getElementById('fgNama').classList.add('has-error');valid=false}else{document.getElementById('fgNama').classList.remove('has-error')}
    if(!obj.alamat){document.getElementById('fgAlamat').classList.add('has-error');valid=false}else{document.getElementById('fgAlamat').classList.remove('has-error')}
    if(!valid)return;
    if(eid){const idx=penerimaData.findIndex(x=>x.id==eid);if(idx>=0){penerimaData[idx]={...penerimaData[idx],...obj}}addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Penerima Bantuan','Mengubah data penerima: '+obj.nama);showToast('Data penerima berhasil diperbarui','success')}
    else{obj.id=penerimaData.length?Math.max(...penerimaData.map(x=>x.id))+1:1;penerimaData.push(obj);addAuditEntry(currentUser.nama.split(',')[0],'Tambah','Penerima Bantuan','Menambahkan data penerima: '+obj.nama);showToast('Data penerima berhasil ditambahkan','success')}
    closeModal('penerimaModal');renderPenerimaTable();
}
function deletePenerima(id){const p=penerimaData.find(x=>x.id===id);showConfirm('Hapus data penerima "'+(p?p.nama:'')+'"?',()=>{penerimaData=penerimaData.filter(x=>x.id!==id);addAuditEntry(currentUser.nama.split(',')[0],'Hapus','Penerima Bantuan','Menghapus data penerima: '+(p?p.nama:''));showToast('Data penerima berhasil dihapus','success');renderPenerimaTable()})}
function detailPenerima(id){const p=penerimaData.find(x=>x.id===id);if(!p)return;document.getElementById('detailModalTitle').textContent='Detail Penerima Bantuan';document.getElementById('detailModalBody').innerHTML=`<div class="detail-row"><div class="detail-label">NIK</div><div class="detail-value" style="font-family:monospace">${p.nik}</div></div><div class="detail-row"><div class="detail-label">Nama Lengkap</div><div class="detail-value">${p.nama}</div></div><div class="detail-row"><div class="detail-label">Alamat</div><div class="detail-value">${p.alamat}</div></div><div class="detail-row"><div class="detail-label">Kecamatan</div><div class="detail-value">${p.kecamatan}</div></div><div class="detail-row"><div class="detail-label">Jenis Bantuan</div><div class="detail-value">${p.bantuan}</div></div><div class="detail-row"><div class="detail-label">Status</div><div class="detail-value"><span class="status-badge ${statusBadgeClass(p.status)}">${p.status}</span></div></div>`;openModal('detailModal')}

/* ========== DONATUR ========== */
function getFilteredDonatur(){const j=document.getElementById('filterJenisDonatur').value;const s=document.getElementById('filterStatusDonatur').value;const q=document.getElementById('searchDonatur').value.toLowerCase();return donaturData.filter(d=>{if(j&&d.jenis!==j)return false;if(s&&d.status!==s)return false;if(q&&!d.nama.toLowerCase().includes(q))return false;return true})}
function renderDonaturTable(){const f=getFilteredDonatur();const tp=Math.max(1,Math.ceil(f.length/PAGE_SIZE));currentPages.donatur=Math.min(currentPages.donatur,tp);const s=(currentPages.donatur-1)*PAGE_SIZE;const d=f.slice(s,s+PAGE_SIZE);document.getElementById('donaturTableBody').innerHTML=d.map((x,i)=>`<tr><td>${s+i+1}</td><td><strong>${x.nama}</strong></td><td><span class="status-badge ${statusBadgeClass(x.jenis)}">${x.jenis}</span></td><td>${x.kontak}</td><td style="max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${x.alamat}">${x.alamat}</td><td><strong>${formatCurrency(x.kontribusi)}</strong></td><td><span class="status-badge ${statusBadgeClass(x.status)}">${x.status}</span></td><td><div class="action-btns"><button class="btn btn-icon btn-outline btn-sm" title="Detail" onclick="detailDonatur(${x.id})"><i class="fas fa-eye"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Edit" onclick="editDonatur(${x.id})"><i class="fas fa-pen"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Hapus" style="color:var(--danger);border-color:var(--danger)" onclick="deleteDonatur(${x.id})"><i class="fas fa-trash"></i></button></div></td></tr>`).join('');renderPagination('donaturPagination',f.length,currentPages.donatur,tp,p=>{currentPages.donatur=p;renderDonaturTable()})}
function openDonaturModal(data=null){['fgNamaDonatur','fgKontakDonatur'].forEach(id=>document.getElementById(id).classList.remove('has-error'));document.getElementById('donaturEditId').value=data?data.id:'';document.getElementById('donaturModalTitle').textContent=data?'Edit Donatur':'Tambah Donatur';document.getElementById('fNamaDonatur').value=data?data.nama:'';document.getElementById('fJenisDonatur').value=data?data.jenis:'Perorangan';document.getElementById('fKontakDonatur').value=data?data.kontak:'';document.getElementById('fAlamatDonatur').value=data?data.alamat:'';document.getElementById('fKontribusi').value=data?data.kontribusi:'';document.getElementById('fStatusDonatur').value=data?data.status:'Aktif';openModal('donaturModal')}
function editDonatur(id){const d=donaturData.find(x=>x.id===id);if(d)openDonaturModal(d)}
function saveDonatur(){const eid=document.getElementById('donaturEditId').value;const obj={nama:document.getElementById('fNamaDonatur').value.trim(),jenis:document.getElementById('fJenisDonatur').value,kontak:document.getElementById('fKontakDonatur').value.trim(),alamat:document.getElementById('fAlamatDonatur').value.trim(),kontribusi:Number(document.getElementById('fKontribusi').value)||0,status:document.getElementById('fStatusDonatur').value};let valid=true;if(!obj.nama){document.getElementById('fgNamaDonatur').classList.add('has-error');valid=false}else{document.getElementById('fgNamaDonatur').classList.remove('has-error')}if(!obj.kontak){document.getElementById('fgKontakDonatur').classList.add('has-error');valid=false}else{document.getElementById('fgKontakDonatur').classList.remove('has-error')}if(!valid)return;if(eid){const idx=donaturData.findIndex(x=>x.id==eid);if(idx>=0)donaturData[idx]={...donaturData[idx],...obj};addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Donatur','Mengubah data donatur: '+obj.nama);showToast('Data donatur berhasil diperbarui','success')}else{obj.id=donaturData.length?Math.max(...donaturData.map(x=>x.id))+1:1;donaturData.push(obj);addAuditEntry(currentUser.nama.split(',')[0],'Tambah','Donatur','Menambahkan data donatur: '+obj.nama);showToast('Data donatur berhasil ditambahkan','success')}closeModal('donaturModal');renderDonaturTable()}
function deleteDonatur(id){const d=donaturData.find(x=>x.id===id);showConfirm('Hapus data donatur "'+(d?d.nama:'')+'"?',()=>{donaturData=donaturData.filter(x=>x.id!==id);addAuditEntry(currentUser.nama.split(',')[0],'Hapus','Donatur','Menghapus data donatur: '+(d?d.nama:''));showToast('Data donatur berhasil dihapus','success');renderDonaturTable()})}
function detailDonatur(id){const d=donaturData.find(x=>x.id===id);if(!d)return;document.getElementById('detailModalTitle').textContent='Detail Donatur';document.getElementById('detailModalBody').innerHTML=`<div class="detail-row"><div class="detail-label">Nama Donatur</div><div class="detail-value">${d.nama}</div></div><div class="detail-row"><div class="detail-label">Jenis</div><div class="detail-value"><span class="status-badge ${statusBadgeClass(d.jenis)}">${d.jenis}</span></div></div><div class="detail-row"><div class="detail-label">Kontak</div><div class="detail-value">${d.kontak}</div></div><div class="detail-row"><div class="detail-label">Alamat</div><div class="detail-value">${d.alamat}</div></div><div class="detail-row"><div class="detail-label">Kontribusi</div><div class="detail-value"><strong>${formatCurrency(d.kontribusi)}</strong></div></div><div class="detail-row"><div class="detail-label">Status</div><div class="detail-value"><span class="status-badge ${statusBadgeClass(d.status)}">${d.status}</span></div></div>`;openModal('detailModal')}

/* ========== MITRA ========== */
function getFilteredMitra(){const s=document.getElementById('filterStatusMitra').value;const q=document.getElementById('searchMitra').value.toLowerCase();return mitraData.filter(m=>{if(s&&m.status!==s)return false;if(q&&!m.nama.toLowerCase().includes(q))return false;return true})}
function renderMitraTable(){const f=getFilteredMitra();const tp=Math.max(1,Math.ceil(f.length/PAGE_SIZE));currentPages.mitra=Math.min(currentPages.mitra,tp);const s=(currentPages.mitra-1)*PAGE_SIZE;const d=f.slice(s,s+PAGE_SIZE);document.getElementById('mitraTableBody').innerHTML=d.map((m,i)=>`<tr><td>${s+i+1}</td><td><strong>${m.nama}</strong></td><td>${m.wilayah}</td><td>${m.kapasitas}</td><td>${m.kontak}</td><td><span class="status-badge ${statusBadgeClass(m.status)}">${m.status}</span></td><td><div class="action-btns"><button class="btn btn-icon btn-outline btn-sm" title="Detail" onclick="detailMitra(${m.id})"><i class="fas fa-eye"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Edit" onclick="editMitra(${m.id})"><i class="fas fa-pen"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Hapus" style="color:var(--danger);border-color:var(--danger)" onclick="deleteMitra(${m.id})"><i class="fas fa-trash"></i></button></div></td></tr>`).join('');renderPagination('mitraPagination',f.length,currentPages.mitra,tp,p=>{currentPages.mitra=p;renderMitraTable()})}
function openMitraModal(data=null){document.getElementById('fgNamaMitra').classList.remove('has-error');document.getElementById('mitraEditId').value=data?data.id:'';document.getElementById('mitraModalTitle').textContent=data?'Edit Mitra Penyalur':'Tambah Mitra Penyalur';document.getElementById('fNamaMitra').value=data?data.nama:'';document.getElementById('fWilayahMitra').value=data?data.wilayah.split(',')[0].trim():KECAMATAN[0];document.getElementById('fKapasitas').value=data?data.kapasitas.replace(' paket/bulan',''):'';document.getElementById('fKontakMitra').value=data?data.kontak:'';document.getElementById('fStatusMitra').value=data?data.status:'Aktif';openModal('mitraModal')}
function editMitra(id){const m=mitraData.find(x=>x.id===id);if(m)openMitraModal(m)}
function saveMitra(){const eid=document.getElementById('mitraEditId').value;const obj={nama:document.getElementById('fNamaMitra').value.trim(),wilayah:document.getElementById('fWilayahMitra').value,kapasitas:(document.getElementById('fKapasitas').value||'0')+' paket/bulan',kontak:document.getElementById('fKontakMitra').value.trim(),status:document.getElementById('fStatusMitra').value};if(!obj.nama){document.getElementById('fgNamaMitra').classList.add('has-error');return}document.getElementById('fgNamaMitra').classList.remove('has-error');if(eid){const idx=mitraData.findIndex(x=>x.id==eid);if(idx>=0)mitraData[idx]={...mitraData[idx],...obj};addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Mitra Penyalur','Mengubah data mitra: '+obj.nama);showToast('Data mitra berhasil diperbarui','success')}else{obj.id=mitraData.length?Math.max(...mitraData.map(x=>x.id))+1:1;mitraData.push(obj);addAuditEntry(currentUser.nama.split(',')[0],'Tambah','Mitra Penyalur','Menambahkan data mitra: '+obj.nama);showToast('Data mitra berhasil ditambahkan','success')}closeModal('mitraModal');renderMitraTable()}
function deleteMitra(id){const m=mitraData.find(x=>x.id===id);showConfirm('Hapus data mitra "'+(m?m.nama:'')+'"?',()=>{mitraData=mitraData.filter(x=>x.id!==id);addAuditEntry(currentUser.nama.split(',')[0],'Hapus','Mitra Penyalur','Menghapus data mitra: '+(m?m.nama:''));showToast('Data mitra berhasil dihapus','success');renderMitraTable()})}
function detailMitra(id){const m=mitraData.find(x=>x.id===id);if(!m)return;document.getElementById('detailModalTitle').textContent='Detail Mitra Penyalur';document.getElementById('detailModalBody').innerHTML=`<div class="detail-row"><div class="detail-label">Nama Mitra</div><div class="detail-value">${m.nama}</div></div><div class="detail-row"><div class="detail-label">Wilayah</div><div class="detail-value">${m.wilayah}</div></div><div class="detail-row"><div class="detail-label">Kapasitas</div><div class="detail-value">${m.kapasitas}</div></div><div class="detail-row"><div class="detail-label">Kontak Person</div><div class="detail-value">${m.kontak}</div></div><div class="detail-row"><div class="detail-label">Status</div><div class="detail-value"><span class="status-badge ${statusBadgeClass(m.status)}">${m.status}</span></div></div>`;openModal('detailModal')}

/* ========== AUDIT ========== */
function renderAuditTable(){const u=document.getElementById('filterAuditUser').value;const a=document.getElementById('filterAuditAktivitas').value;const dt=document.getElementById('filterAuditDate').value;const q=document.getElementById('searchAudit').value.toLowerCase();const filtered=auditData.filter(x=>{if(u&&x.user!==u)return false;if(a&&!x.aksi.includes(a))return false;if(dt&&!x.waktu.startsWith(dt))return false;if(q&&!x.detail.toLowerCase().includes(q)&&!x.user.toLowerCase().includes(q))return false;return true});const tp=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));currentPages.audit=Math.min(currentPages.audit,tp);const s=(currentPages.audit-1)*PAGE_SIZE;const d=filtered.slice(s,s+PAGE_SIZE);const iconMap={'Tambah':'add','Ubah':'edit','Hapus':'delete','Lihat':'view','Export':'view'};const faMap={'Tambah':'fa-plus','Ubah':'fa-pen','Hapus':'fa-trash','Lihat':'fa-eye','Export':'fa-download'};document.getElementById('auditTableBody').innerHTML=d.map((x,i)=>`<tr><td>${s+i+1}</td><td><strong>${x.user}</strong></td><td><span style="display:inline-flex;align-items:center;gap:6px"><span class="activity-icon ${iconMap[x.aksi]||'view'}" style="width:26px;height:26px;font-size:11px"><i class="fas ${faMap[x.aksi]||'fa-eye'}"></i></span>${x.aksi}</span></td><td>${x.modul}</td><td style="font-size:12px;color:var(--text-secondary)">${x.waktu}</td><td>${x.detail}</td></tr>`).join('');renderPagination('auditPagination',filtered.length,currentPages.audit,tp,p=>{currentPages.audit=p;renderAuditTable()})}

/* ========== LAPORAN ========== */
let laporanChartInstance=null;
function generateReport(){
    const layak=penerimaData.filter(p=>p.status==='Layak').length;
    const totalDonasi=donaturData.reduce((s,d)=>s+d.kontribusi,0);
    document.getElementById('rptPenerima').textContent=layak.toLocaleString('id-ID');
    document.getElementById('rptDonasi').textContent=formatCurrency(totalDonasi);
    document.getElementById('rptDistribusi').textContent=rand(1000,1500).toLocaleString('id-ID');
    document.getElementById('rptAkurasi').textContent='97.8%';
    const kecCount={};penerimaData.forEach(p=>{kecCount[p.kecamatan]=(kecCount[p.kecamatan]||0)+1});
    document.getElementById('rekapPenerima').innerHTML=Object.entries(kecCount).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="report-stat-row"><span class="rs-label">${k}</span><span class="rs-value">${v.toLocaleString('id-ID')}</span></div>`).join('');
    const jenisCount={};donaturData.forEach(d=>{jenisCount[d.jenis]=(jenisCount[d.jenis]||0)+1});
    document.getElementById('rekapDonatur').innerHTML=Object.entries(jenisCount).map(([k,v])=>`<div class="report-stat-row"><span class="rs-label">${k}</span><span class="rs-value">${v}</span></div>`).join('');
    const mitStatusCount={};mitraData.forEach(m=>{mitStatusCount[m.status]=(mitStatusCount[m.status]||0)+1});
    document.getElementById('rekapMitra').innerHTML=Object.entries(mitStatusCount).map(([k,v])=>`<div class="report-stat-row"><span class="rs-label">Mitra ${k}</span><span class="rs-value">${v}</span></div>`).join('');
    if(laporanChartInstance)laporanChartInstance.destroy();
    laporanChartInstance=new Chart(document.getElementById('chartLaporan').getContext('2d'),{type:'bar',data:{labels:['Jan','Feb','Mar','Apr','Mei','Jun'],datasets:[{label:'Penerima Verifikasi',data:[820,960,880,1120,1040,layak],backgroundColor:'rgba(15,76,129,0.75)',borderRadius:4},{label:'Donasi (juta)',data:[340,420,380,510,470,Math.round(totalDonasi/1000000)],backgroundColor:'rgba(0,168,107,0.75)',borderRadius:4}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'top',labels:{usePointStyle:true,font:{size:11}}}},scales:{y:{beginAtZero:true,grid:{color:'rgba(0,0,0,0.04)'}},x:{grid:{display:false}}}}});
}

/* ========== USERS ========== */
function getFilteredUsers(){const r=document.getElementById('filterRoleUser').value;const q=document.getElementById('searchUser').value.toLowerCase();return usersData.filter(u=>{if(r&&u.role!==r)return false;if(q&&!u.nama.toLowerCase().includes(q)&&!u.email.toLowerCase().includes(q))return false;return true})}
function renderUsersTable(){const f=getFilteredUsers();const tp=Math.max(1,Math.ceil(f.length/PAGE_SIZE));currentPages.users=Math.min(currentPages.users,tp);const s=(currentPages.users-1)*PAGE_SIZE;const d=f.slice(s,s+PAGE_SIZE);document.getElementById('usersTableBody').innerHTML=d.map((u,i)=>`<tr><td>${s+i+1}</td><td><strong>${u.nama}</strong></td><td>${u.email}</td><td><span class="status-badge ${u.role==='Admin'?'layak':u.role==='Pimpinan'?'verifikasi':'perorangan'}">${u.role}</span></td><td><span class="status-badge ${statusBadgeClass(u.status)}">${u.status}</span></td><td><div class="action-btns"><button class="btn btn-icon btn-outline btn-sm" title="Detail" onclick="detailUser(${u.id})"><i class="fas fa-eye"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Edit" onclick="editUser(${u.id})"><i class="fas fa-pen"></i></button><button class="btn btn-icon btn-outline btn-sm" title="Hapus" style="color:var(--danger);border-color:var(--danger)" onclick="deleteUser(${u.id})"><i class="fas fa-trash"></i></button></div></td></tr>`).join('');renderPagination('usersPagination',f.length,currentPages.users,tp,p=>{currentPages.users=p;renderUsersTable()})}
function openUserModal(data=null){['fgNamaUser','fgEmailUser'].forEach(id=>document.getElementById(id).classList.remove('has-error'));document.getElementById('userEditId').value=data?data.id:'';document.getElementById('userModalTitle').textContent=data?'Edit Pengguna':'Tambah Pengguna';document.getElementById('fNamaUser').value=data?data.nama:'';document.getElementById('fEmailUser').value=data?data.email:'';document.getElementById('fRoleUser').value=data?data.role:'Operator Bidang';document.getElementById('fStatusUser').value=data?data.status:'Aktif';openModal('userModal')}
function editUser(id){const u=usersData.find(x=>x.id===id);if(u)openUserModal(u)}
function saveUser(){const eid=document.getElementById('userEditId').value;const obj={nama:document.getElementById('fNamaUser').value.trim(),email:document.getElementById('fEmailUser').value.trim(),role:document.getElementById('fRoleUser').value,status:document.getElementById('fStatusUser').value};let valid=true;if(!obj.nama){document.getElementById('fgNamaUser').classList.add('has-error');valid=false}else{document.getElementById('fgNamaUser').classList.remove('has-error')}if(!obj.email||!obj.email.includes('@')){document.getElementById('fgEmailUser').classList.add('has-error');valid=false}else{document.getElementById('fgEmailUser').classList.remove('has-error')}if(!valid)return;if(eid){const idx=usersData.findIndex(x=>x.id==eid);if(idx>=0)usersData[idx]={...usersData[idx],...obj};addAuditEntry(currentUser.nama.split(',')[0],'Ubah','Pengguna','Mengubah data user: '+obj.nama);showToast('Data pengguna berhasil diperbarui','success')}else{obj.id=usersData.length?Math.max(...usersData.map(x=>x.id))+1:1;usersData.push(obj);addAuditEntry(currentUser.nama.split(',')[0],'Tambah','Pengguna','Menambahkan user baru: '+obj.nama);showToast('Data pengguna berhasil ditambahkan','success')}closeModal('userModal');renderUsersTable()}
function deleteUser(id){const u=usersData.find(x=>x.id===id);showConfirm('Hapus pengguna "'+(u?u.nama:'')+'"?',()=>{usersData=usersData.filter(x=>x.id!==id);addAuditEntry(currentUser.nama.split(',')[0],'Hapus','Pengguna','Menghapus user: '+(u?u.nama:''));showToast('Data pengguna berhasil dihapus','success');renderUsersTable()})}
function detailUser(id){const u=usersData.find(x=>x.id===id);if(!u)return;document.getElementById('detailModalTitle').textContent='Detail Pengguna';document.getElementById('detailModalBody').innerHTML=`<div class="detail-row"><div class="detail-label">Nama</div><div class="detail-value">${u.nama}</div></div><div class="detail-row"><div class="detail-label">Email</div><div class="detail-value">${u.email}</div></div><div class="detail-row"><div class="detail-label">Role</div><div class="detail-value"><span class="status-badge ${u.role==='Admin'?'layak':u.role==='Pimpinan'?'verifikasi':'perorangan'}">${u.role}</span></div></div><div class="detail-row"><div class="detail-label">Status</div><div class="detail-value"><span class="status-badge ${statusBadgeClass(u.status)}">${u.status}</span></div></div>`;openModal('detailModal')}

/* ========== INIT ========== */
function populateFilters(){
    [['filterKecPenerima','Semua Kecamatan'],['filterLaporanKec','Semua Kecamatan']].forEach(([id,label])=>{const s=document.getElementById(id);if(!s)return;s.innerHTML=`<option value="">${label}</option>`;KECAMATAN.forEach(k=>s.innerHTML+=`<option>${k}</option>`)});
    [['fKecamatan',null],['fWilayahMitra',null]].forEach(([id])=>{const s=document.getElementById(id);if(!s)return;s.innerHTML='';KECAMATAN.forEach(k=>s.innerHTML+=`<option>${k}</option>`)});
    const auSel=document.getElementById('filterAuditUser');if(auSel){auSel.innerHTML='<option value="">Semua User</option>';AUDIT_USERS.forEach(u=>auSel.innerHTML+=`<option>${u}</option>`)}
    // Bantuan filter
    const bf=document.getElementById('filterBantuan');if(bf){bf.innerHTML='<option value="">Semua Jenis</option>';BANTUAN_TYPES.forEach(b=>bf.innerHTML+=`<option>${b}</option>`)}
}

function initApp(){
    populateFilters();
    renderDashboard();
    renderNotifications();
    renderProfile();
    // Restore dark mode
    if(localStorage.getItem('simadu_dark')==='1'){document.getElementById('toggleDarkMode').checked=true;document.documentElement.classList.add('dark-mode')}
    // Restore settings
    if(localStorage.getItem('simadu_notifEmail')==='0')document.getElementById('toggleNotifEmail').checked=false;
    if(localStorage.getItem('simadu_notifPush')==='0')document.getElementById('toggleNotifPush').checked=false;
}

// Loading & auto-login check
window.addEventListener('load',function(){
    setTimeout(()=>{
        document.getElementById('loadingOverlay').style.opacity='0';
        document.getElementById('loadingOverlay').style.transition='0.5s';
        setTimeout(()=>document.getElementById('loadingOverlay').style.display='none',500);
    },600);
    // Remember me
    if(localStorage.getItem('simadu_remember')==='1'&&localStorage.getItem('simadu_logged')==='1'){
        const email=localStorage.getItem('simadu_email')||'admin@dinsos.bandung.go.id';
        document.getElementById('loginEmail').value=email;
        document.getElementById('loginPassword').value='admin123';
        document.getElementById('rememberMe').checked=true;
        // Auto login
        document.getElementById('loginPage').style.display='none';
        document.getElementById('appShell').style.display='block';
        initApp();
    }
});

// Keyboard shortcut Ctrl+K
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();const s=document.getElementById('globalSearch');if(s)s.focus()}});