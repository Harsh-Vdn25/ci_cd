export default async function Home(){
  const url = process.env.HTTP_URL;
    if(!url){
    throw new Error("No env found");
  }
  const res = await fetch(url);
  const user = await res.json();
  return (
    <div>
      id:{user?.id}

      username:{user?.username}
    </div>
  );
}