
let student = {
    firstName:  "Supakit",
    lastName: "Sripakananon",
    STUid: "670710338",
    major: "IT",
    introduce() {
        return this.firstName + " " + this.lastName + " " + this.STUid + " " + this.major 
    }
}

student.gpa = "3.4";
delete student.major;
//console.log(student.gpa); เรียกใช้ การเพิ่ม propety
//console.log(student.introduce()); เรียกใช้ method introduce()