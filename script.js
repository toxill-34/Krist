let companies = JSON.parse(localStorage.getItem("companies") || "[]");
window.onload = function(){
  let name = localStorage.getItem("adminName") || "Admin";
  document.getElementById("welcome").innerHTML = "Welcome, " + name;
  document.getElementById("cDate").valueAsDate = new Date();
  displayCompanies();
}
function saveCompany(){
  let id = document.getElementById("editId").value;
  let data = {
    id: id ? id : Date.now().toString(),
    name: document.getElementById("cName").value,
    reg: document.getElementById("cReg").value,
    owner: document.getElementById("cOwner").value,
    phone: document.getElementById("cPhone").value,
    email: document.getElementById("cEmail").value,
    location: document.getElementById("cLocation").value,
    type: document.getElementById("cType").value,
    emp: document.getElementById("cEmp").value || 0,
    {/* Employee Names Input */}
<div>
  <label>Names of Employees</label>
  <textarea
    placeholder="Type names, one per line. Example:
John Kamau
Mary Wanjiru
Peter Otieno"
    value={employeeNames}
    onChange={(e) => setEmployeeNames(e.target.value)}
    rows={4}
    style={{ width: "100%", padding: "10px", borderRadius: "8px" }}
  />
  <p style={{ fontSize: "12px" }}>Type one name per line</p>
</div>
    status: document.getElementById("cStatus").value,
    date: document.getElementById("cDate").value
  };
  if(!data.name){ alert("Please enter Company Name"); return; }
  const [employeeNames, setEmployeeNames] = useState("");
  if(id){
    let i = companies.findIndex(c=>c.id==id);
    companies[i]=data;
  } else { companies.push(data); }
  localStorage.setItem("companies", JSON.stringify(companies));
  clearForm(); displayCompanies();
  alert("Company Saved!");
}
function displayCompanies(){
  <div>
  <strong>Employees:</strong>
  <ul>
    {company.employeeNames.map((name, i) => (
      <li key={i}>{name}</li>
    ))}
  </ul>
</div>
  let search = document.getElementById("search").value.toLowerCase();
  let filtered = companies.filter(c => (c.name+" "+c.location+" "+c.owner+" "+c.phone).toLowerCase().includes(search));
  let html = "";
  filtered.forEach(c=>{
    html += `<tr>
      <td><b>${c.name}</b><br><small>${c.reg} | ${c.date}</small></td>
      <td>${c.owner}<br><small>${c.email}</small></td>
      <td>${c.phone}</td><td>${c.location}</td><td>${c.type}</td><td>${c.emp}</td>
      <td>${c.status}</td>
      <td><button onclick="editCompany('${c.id}')">Edit</button> <button onclick="deleteCompany('${c.id}')" style="background:red">Delete</button></td>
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
  document.getElementById("editId").value=c.id;
  document.getElementById("cName").value=c.name;
  document.getElementById("cReg").value=c.reg;
  document.getElementById("cOwner").value=c.owner;
  document.getElementById("cPhone").value=c.phone;
  document.getElementById("cEmail").value=c.email;
  document.getElementById("cLocation").value=c.location;
  document.getElementById("cType").value=c.type;
  document.getElementById("cEmp").value=c.emp;
  document.getElementById("cStatus").value=c.status;
  document.getElementById("cDate").value=c.date;
  document.getElementById("formTitle").innerHTML="Edit Company";
  document.getElementById("saveBtn").innerHTML="Update Company";
  window.scrollTo(0,0);
}
function deleteCompany(id){
  if(confirm("Delete this company?")){ companies = companies.filter(c=>c.id!=id); localStorage.setItem("companies", JSON.stringify(companies)); displayCompanies(); }
}
function clearForm(){
  ["editId","cName","cReg","cOwner","cPhone","cEmail","cLocation","cEmp"].forEach(i=>document.getElementById(i).value="");
  document.getElementById("formTitle").innerHTML="Add New Company";
  document.getElementById("saveBtn").innerHTML="Add Company";
}
function exportCSV(){
  let csv = "Name,Reg,Owner,Phone,Email,Location,Type,Employees,Status,Date\n";
  companies.forEach(c=>{ csv += `"${c.name}","${c.reg}","${c.owner}","${c.phone}","${c.email}","${c.location}","${c.type}","${c.emp}","${c.status}","${c.date}"\n`; });
  let a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv],{type:"text/csv"})); a.download="companies.csv"; a.click();
}