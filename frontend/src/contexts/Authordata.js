import axios from "axios";


export async function testRouter() {
  try {
    const res = await axios.get("http://localhost:4000/test");
    console.log(res.data); 
  } catch (err) {
    console.error(err);
  }
}
