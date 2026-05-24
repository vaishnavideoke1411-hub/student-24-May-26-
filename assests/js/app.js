const cl=console.log;

const formContainer=document.getElementById('formContainer');
const stdForm=document.getElementById('stdForm');
const fnameControl=document.getElementById('fname');
const lnameControl=document.getElementById('lname');
const emailControl=document.getElementById('email');
const contactControl=document.getElementById('contact');
const addStdbtn=document.getElementById('addStdbtn');
const updatebtn=document.getElementById('updatestdbtn');

                                     
function snackbar(msg){
    Swal.fire({
        title:msg,
        icon : "success",
        timer:3000
})
}

let stdArr=[];
// let stdArr =[
//               {
//                 fname : 'Jhone',
//                 lname : 'Doe',
//                 email : 'jhone@gmail.com',
//                 contact : 7894561232,
//                 // std_id : 'h25632-785469552-8256225f52'
//               },
//                {
//                 fname : 'Mary',
//                 lname : 'Doe',
//                 email : 'mary@gmail.com',
//                 contact : 1234567890,
//                 // std_id : 'h25632-785469552-8256225f60'
//               },
//                {
//                 fname : 'May',
//                 lname : 'Doe',
//                 email : 'may@gmail.com',
//                 contact : 7754812365,
//                 // std_id : 'h25632-785469552-8256225f652'
//               }

// ]

// localStorage.setItem('stdArr',JSON.stringify(stdArr));
if(localStorage.getItem('stdArr')){
    stdArr=JSON.parse(localStorage.getItem('stdArr'))
}

function  templating(arr){
        let result='';
        arr.forEach((s,i)=>{
            result +=`<tr id=${s.stdId}>
                                    <td>${i+1}</td>
                                    <td>${s.fname} ${s.lname}</td>
                                    <td>${s.email}</td>
                                    <td>${s.contact}</td>
                                    <td>
                                        <i class="fa-solid fa-pen-to-square fa-2x text-primary" 
                                            role="button" 
                                            onclick="onEdit(this)">
                                        </i>
                                    </td>
                                    <td>
                                        <i class="fa-solid fa-trash-can fa-2x text-danger" 
                                            role="button"
                                            onclick="onRemove(this)">
                                        </i>
                                    </td>
                                </tr>`
        })
        formContainer.innerHTML=result;
}
templating(stdArr);

function onAddStd(eve){
    eve.preventDefault();
    let NEW_STD={
        fname :fnameControl.value,
        lname :lnameControl.value,
        email:emailControl.value,
        contact :contactControl.value,
        stdId:Date.now().toString()
    }
// cl(NEW_STD)

    stdArr.push(NEW_STD);
    localStorage.setItem('stdArr',JSON.stringify(stdArr))

    let tr=document.createElement('tr');
    tr.id=NEW_STD.stdId;
    tr.innerHTML=`
                    <td>${stdArr.length}</td>
                    <td>${NEW_STD.fname} ${NEW_STD.lname}</td>
                    <td>${NEW_STD.email}</td>
                    <td>${NEW_STD.contact}</td>
                    <td>
                        <i class="fa-solid fa-pen-to-square fa-2x text-primary"  
                            role="button"
                            onclick="onEdit(this)">
                        </i>
                    </td>
                    <td>
                        <i class="fa-solid fa-trash-can fa-2x text-danger" 
                            role="button"
                            onclick="onRemove(this)">
                        </i>
                    </td>`

    formContainer.append(tr)   
    stdForm.reset();

    snackbar(`The todo Item ${NEW_STD.fname} ${NEW_STD.lname} Added Successfully!!`)

}

function onEdit(eve){
    let EDIT_ID=eve.closest('tr').id
    localStorage.setItem('EDIT_ID',EDIT_ID);
    
    let Edit_obj=stdArr.find(s=>s.stdId===EDIT_ID);
    fnameControl.value = Edit_obj.fname;
    lnameControl.value = Edit_obj.lname;
    emailControl.value = Edit_obj.email;
    contactControl.value = Edit_obj.contact

    addStdbtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
}
function onRemove(eve){
    let Remove_id=eve.closest('tr').id
    let get_index = stdArr.findIndex(s=>s.stdId===Remove_id);

    let remove_obj=stdArr.splice('get_index',1);
    localStorage.setItem('stdArr',JSON.stringify(stdArr));
    eve.closest('tr').remove()
    let allTrs = [...document.querySelectorAll('#formContainer tr')]
    allTrs.forEach((tr,i)=>{
        tr.firstElementChild.innerHTML=i+1;
    });
   
    snackbar`the todo Item ${remove_obj.fname} ${remove_obj.lname} Rmove Successfully!!`
}

function onUpdate(eve){
    let Updated_id=localStorage.getItem('EDIT_ID');
    
    let updated_obj={
        fname:fnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        stdId:Updated_id
    }
    
    // stdForm.reset();

    let getIndex=stdArr.findIndex(s=>s.stdId===Updated_id);
    stdArr[getIndex]=updated_obj;
    localStorage.setItem('stdArr',JSON.stringify(stdArr));

    localStorage.removeItem('EDIT_ID');

    let tr = document.getElementById(Updated_id).children

    tr[1].innerText=`${updated_obj.fname} ${updated_obj.lname}`
    tr[2].innerText=`${updated_obj.email}`
    tr[3].innerText=`${updated_obj.contact}`

    addStdbtn.classList.remove('d-none')
    updatebtn.classList.add('d-none')
    stdForm.reset();
    snackbar(`The todo Item ${updated_obj.fname} ${updated_obj.lname} updated successfully!!`)
    
}

stdForm.addEventListener('submit',onAddStd)
updatebtn.addEventListener('click',onUpdate)
