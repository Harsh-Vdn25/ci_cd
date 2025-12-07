export default async function Home(){
  const res = await fetch("http://localhost:5001");
  const user = await res.json();
  console.log(user)
  return (
    <div>
      {user?.id}
      {user?.username}
    </div>
  );
}