function showdata(){
    let input =document.getElementById("city")
    getweather(input.value) 
}
async function getweather(city) {
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'a0563d4b29msh2e363ec14210dffp11b43ajsnbec073566f92',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};
try {
	const response = await fetch(url, options);
	const result = await response.json();
	showData(result.main.temp);
} catch (error) {
	console.log(error);
}
}
function showData(data){
  let box=document.getElementsByClassName("p1")[0]
  box.innerHTML=`
   <h3>${data}°C</h3>
  `
}


