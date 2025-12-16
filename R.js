// let students = [
//     {
//         id:"STU001",
//         name:"Alex Johnson",
//         email:"alex.johnson@example.com",
//         major:"Computer Science",
//         photo: "",
//         date:"2025-01-15"
//     },
// {
//     id:"STU002",
//         name:"Maria Gracia",
//         email:"maria.gracia@example.com",
//         major:"Electrical Engineering",
//         photo: "",
//         date:"2025-01-18"
// },
// {
//     id:"STU003",
//         name:"James Wilson",
//         email:"james.wilson@example.com",
//         major:"Business Administration",
//         photo: "",
//         date:"2025-01-20"
// }
// ];

// //DOM Elements
// const themeToggle = document.getElementById('themeToggle');
// const studentForm = document.getElementById('studentForm');
// const studentsList = document.getElementById('studentsList');
// const studentDetails = document.getElementById('studentDetails');
// const detailPhoto = document.getElementById('detailPhoto');
// const detailName = document.getElementById('detailName');
// const detailId = document.getElementById('detailId ');
// const detailEmail = document.getElementById('detailEmail');
// const detailMajor = document.getElementById('detailMajor');
// const detailDate = document.getElementById('detailDate');
// const notification = document.getElementById('notification');
// const searchInput = document.getElementById('searchInput');
// const tabs = document.querySelectorAll('.tab');
// const tabContents = document.querySelectorAll('.tab-content');









//   T h e m e   T o g g l e 
 const   themeToggle = document.getElementById('themeToggle');
 const   body = document.body;
 const   themeIcon = themeToggle.querySelector('i'); 
 
 themeToggle.addEventListener('click', ()=>{
         body.classList.toggle('dark-mode'); 
         if (body.classList.contains('dark-mode')){ 
                 themeIcon.className = 'fas fa-sun'; 
         } else { 
                 themeIcon.className = 'fas fa-moon'; 
         } 
 } ) ; 
 
 //   T a b   S w i t c h i n g 
 const   tabs = document.querySelectorAll('.tab'); 
 const   tabContents = document.querySelectorAll('.tab-content'); 
 
 tabs.forEach(tab => {
        tab.addEventListener('click', () => {
                const tabName = tab.getAttribute('data-tab');
                 
                 //   R e m o v e   a c t i v e   c l a s s   f r o m   a l l   t a b s   a n d   c o n t e n t s 
                tabs.forEach(t => t.classList.remove('active')); 
                tabContents.forEach(c => c.classList.remove('active'));
                 
                 //   A d d   a c t i v e   c l a s s   t o   c l i c k e d   t a b   a n d   c o r r e s p o n d i n g   c o n t e n t 
             tab.classList.add('active');
                document.getElementById(`${tabName}Tab`).classList.add('active');
         } ) ; 
 } ) ; 
 
 //   S t u d e n t   R e g i s t r a t i o n   F o r m 
 const studentForm = document.getElementById('studentForm');
let students = JSON.parse(localStorage.getItem('students')) || [];
 
studentForm.addEventListener('submit', (e) => {
     e.preventDefault();
         
         const name = document.getElementById('studentName').value;
        const id = document.getElementById('studentId').value;
         const email = document.getElementById('studentEmail').value;
         const major = document.getElementById('studentMajor').value;
         const photoInput = document.getElementById('studentPhoto');
         
         //   C h e c k   i f   s t u d e n t   I D   a l r e a d y   e x i s t s 
        if (students.some(student => student.id === id)) {
                showNotification('Student ID already exists!', 'error');
                return;
         } 
         
         const newStudent= {
                id: id,
                name: name,
                email : email,
                major : major,
                poo: photoInput.files[0] ? URL.createObjectURL(photoInput.files[0]) : 'https://via.placeholder.com/200x200/4361ee/ffffff?text=' +name.charAt(0).toUpperCase(),
                registrationDate: new Date().toLocaleDateString()
         } ; 
         
        students.push(newStudent);
        localStorage.setItem('students', JSON.stringify(students));
         
         //   R e s e t   f o r m 
        studentForm.reset();
         
         //   S h o w   n o t i f i c a t i o n 
        showNotification('Student registered successfully!');
         
         //   R e f r e s h   t h e   s t u d e n t   l i s t 
        renderStudents();
 } ) ; 
 
 //   R e n d e r   S t u d e n t s   L i s t 
function renderStudents(studentList = students) {
        const studentsList = document.getElementById('studentsList');
         
        if (studentList.length === 0) {
                studentsList.innerHTML = `
                     <div class="empty-state">
                      <i class="fas fa-user-graduate"></i>
                                <h3>No Students Registered</h3>
                                <p>Add students using the registration form</p>
                         < / d i v > 
                 ` ; 
                return; 
         } 
         
        studentsList.innerHTML = '';
         
         studentList.forEach(student => {
                const studentItem = document.createElement('div');
                 studentItem.className = 'student-item';
                 studentItem.innerHTML = `
                        <div class="student-avatar">
                                 <img src="${student.photo}" alt="${student.name}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">
                         </div>
                         <div class="student-info">
                                 <divclass="student-name">${student.name}</div>
                                <div class="student-id">${student.id}</div>
                         </div>
                 `; 
                 
                 studentItem.addEventListener('click', () => showStudentDetails(student));
                studentsList.appendChild(studentItem);
         } ) ; 
 } 
 
// Show Student Details
function showStudentDetails(student) {
         const detailPhoto = document.getElementById('detailPhoto');
         const detailName = document.getElementById('detailName');
         const detailId = document.getElementById('detailId');
         const detailEmail = document.getElementById('detailEmail');
         const detailMajor = document.getElementById('detailMajor');
         const detailDate = document.getElementById('detailDate');
         
         detailPhoto.src = student.photo;
         detailPhoto.alt = student.name;
         detailName.textContent = student.name;
         detailId.textContent = student.id;
         detailEmail.textContent = student.email;
         detailMajor.textContent = student.major;
         detailDate.textContent = student.registrationDate;
         
         //   S h o w   t h e   d e t a i l s   s e c t i o n 
        document.getElementById('studentDetails').style.display = 'block'; 
 } 
 
 //   S e a r c h   F u n c t i o n a l i t y 
 const searchInput = document.getElementById('searchInput');
 
searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
         const filteredStudents = students.filter(student => 
             student.name.toLowerCase().includes(searchTerm) ||
                student.id.toLowerCase().includes(searchTerm) ||
                student.email.toLowerCase().includes(searchTerm) ||
                student.major.toLowerCase().includes(searchTerm)
         ) ; 
        renderStudents(filteredStudents);
 } ) ; 
 
 //   N o t i f i c a t i o n   F u n c t i o n 
function showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
         
        if (type === 'error') {
                 notification.style.background = '#e63946';
         } else {
                notification.style.background = 'var(--success)';
         } 
         
        notification.classList.add('show');
         
         setTimeout(() => {
                notification.classList.remove('show');
         }, 3000);
 } 
 
 //   I n i t i a l i z e   t h e   a p p 
document.addEventListener('DOMContentLoaded', () => {
        renderStudents();
         
         //   S e t   i n i t i a l   t h e m e   i c o n 
        if (body.classList.contains('dark-mode')) {
                themeIcon.className = 'fas fa-sun';
         } else {
                 themeIcon.className = 'fas fa-moon';
         } 
 } ) ; 
 ` ` ` 



