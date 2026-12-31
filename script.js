/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  arr.map((value)=>{
    if(value.profession === "developer") console.log(value);
  });
}

function PrintDeveloperbyForEach() {
  arr.forEach((value)=>{
    if(value.profession === "developer") console.log(value);
  });
}

function addData() {
  arr.push({ id: 4, name: "Mic", age: "19", profession: "Analyst" });
  console.log(arr);
}

function removeAdmin() {
  arr = arr.filter((value)=> value.profession !== "admin");
  console.log(arr);
}

function concatenateArray() {
  let arr2 = [
  { id: 5, name: "Tim", age: "18", profession: "IT Support" },
  { id: 6, name: "Bron", age: "20", profession: "Cloud Engineer" },
  { id: 7, name: "Willy", age: "19", profession: "Infra" },
 ];

 let newArr = arr.concat(arr2);
 console.log(newArr);
}
