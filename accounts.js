// Student accounts for the lessons site. Only students listed here can log in.
// Passwords are NOT stored here – only a fingerprint (SHA-256 of "username:password").
// Username = full name, lowercase, no accents, no spaces. To add a student, ask Claude.
// When a student changes their password, the new fingerprint is kept in the Google Sheet tab "Accounts"
// (the Cloudflare Worker ielts082026 reads this file to know the students and their starting password).
// Class 082026 – 5 students – starting password given by the teacher.
window.LESSON_ACCOUNTS = [
  {user:"nguyentoanthang", name:"Nguyễn Toàn Thắng", cls:"082026", hash:"c312f3154598c54bee64938cfeae962b743cbdac41682bbdc7d2a483065b3353"},
  {user:"nguyenmaiphuong", name:"Nguyễn Mai Phương", cls:"082026", hash:"2327398a63e80ca4533d2ffe15f72c49c5f94874cc915b96c51ddc753f0695c3"},
  {user:"laitheminh", name:"Lại Thế Minh", cls:"082026", hash:"cc1045ac373779704324aacb4acf1df8898eb647d53662f44c803b03698f9f91"},
  {user:"trangiabao", name:"Trần Gia Bảo", cls:"082026", hash:"81a1b1a34bce4869401cd8ca94bff378091177f33b28e609c924b4e05538a326"},
  {user:"ngonhatminh", name:"Ngô Nhật Minh", cls:"082026", hash:"b2804192fd27413c9f65c8d764806e08e8745e72e11f2184b7035f9de3bf04e1"},
];
