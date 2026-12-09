let companies = JSON.parse(localStorage.getItem("companies") || "[]");

function getVal(id){ let el = document.getElementById(id); return el ? el.value : ""; }
function setVal(id, val){ let el = document.getElementById(id); if(el) el.value = val; }

window.onload = function(){
  let name = localStorage.getItem("adminName") || "Admin";
  let w = document.getElementById("welcome");
  if(w) w.innerHTML = "Welcome, " + name;
  let d = document.getElementById("cDate");
  if(d) d.valueAsDate = new Date();
  displayCompanies();
}

function saveCompany(){
  let id = getVal("editId");
  let data = {
    id: id ? id : Date.now().toString(),
    name: getVal("cName"),
    reg: getVal("cReg"),
    owner: getVal("cOwner"),
    phone: getVal("cPhone"),
    email: getVal("cEmail"),
    location: getVal("cLocation"),
    type: getVal("cType"),
    emp: getVal("cEmp") || 0,
    empNames: getVal("cEmpNames"),
    status: getVal("cStatus"),
    date: getVal("cDate")
  };
  if(!data.name){ alert("Please enter Company Name"); return; }
  if(id){
    let i = companies.findIndex(c=>c.id==id);
    companies[i]=data;
  } else { companies.push(data); }
  localStorage.setItem("companies", JSON.stringify(companies));
  clearForm(); displayCompanies();
  alert("Company Saved!");
}
function displayCompanies(){
  let search = getVal("search").toLowerCase();
  let filtered = companies.filter(c => (c.name+" "+c.location+" "+c.owner+" "+c.phone).toLowerCase().includes(search));
  let html = "";
  filtered.forEach(c=>{
    let namesList = "-";
    if(c.empNames){
      let names = c.empNames.split("\n").filter(n => n.trim() !== "");
      namesList = names.map(n => "• " + n.trim()).join("<br>");
    }
    html += `<tr>
      <td><b>${c.name}</b><br><small>${c.reg} | ${c.date}</small></td>
      <td>${c.owner}<br><small>${c.email}</small></td>
      <td>${c.phone}</td><td>${c.location}</td><td>${c.type}</td>
      <td>${c.emp}<br><small>${namesList}</small></td>
      <td>${c.status}</td>
      <td><button onclick="editCompany('${c.id}')">Edit</button>
      <td>${c.Action}</td>
       <button onclick="deleteCompany('${c.id}')" style="background:red">Delete</button></td>
    </tr>`;
  });
  document.getElementById("companyList").innerHTML = html;
  document.getElementById("noData").style.display = filtered.length ? "none" : "block";
  document.getElementById("totalCount").innerHTML = companies.length;
  document.getElementById("totalEmp").innerHTML = companies.reduce((s,c)=>s+Number(c.emp||0),0);
  document.getElementById("activeCount").innerHTML = companies.filter(c=>c.status=="Active").length;
}
function editCompany(id){
  let c = companies.find(x=>x.id==id);
  setVal("editId", c.id);
  setVal("cName", c.name);
  setVal("cReg", c.reg);
  setVal("cOwner", c.owner);
  setVal("cPhone", c.phone);
  setVal("cEmail", c.email);
  setVal("cLocation", c.location);
  setVal("cType", c.type);
  setVal("cEmp", c.emp);
  setVal("cEmpNames", c.empNames || "");
  setVal("cStatus", c.status);
  setVal("cDate", c.date);
  document.getElementById("formTitle").innerHTML="Edit Company";
  document.getElementById("saveBtn").innerHTML="Update Company";
  window.scrollTo(0,0);
}

function deleteCompany(id){
  if(confirm("Delete this company?")){ companies = companies.filter(c=>c.id!=id); localStorage.setItem("companies", JSON.stringify(companies)); displayCompanies(); }
}

function clearForm(){
  ["editId","cName","cReg","cOwner","cPhone","cEmail","cLocation","cEmp","cEmpNames"].forEach(i=>setVal(i,""));
  document.getElementById("formTitle").innerHTML="Add New Company";
  document.getElementById("saveBtn").innerHTML="Add Company";
}

function exportCSV(){
  let csv = "Name,Reg,Owner,Phone,Email,Location,Type,Employees,Employee Names,Status,Date\n";
  companies.forEach(c=>{ csv += `"${c.name}","${c.reg}","${c.owner}","${c.phone}","${c.email}","${c.location}","${c.type}","${c.Emp}","${(c.EmpNames||"").replace(/\n/g, "; ")}","${c.status}","${c.date}"\n`; });
  let a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="companies.csv"; a.click();
}