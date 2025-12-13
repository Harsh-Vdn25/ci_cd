import { prisma } from '@repo/db/client'
export default async function Home(){
  const user = await prisma.user.findFirst();
  return (
    <div>
      id:{user?.id}

      username:{user?.username}
    </div>
  );
}