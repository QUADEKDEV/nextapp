"use client"
import Link from "next/link";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   
    
  return (
    <div className="flex h-screen ">
      <div className=" w-40 bg-blue-900 text-white h-full overflow-auto flex flex-col gap-2 p-4">
        <Link className="hover:text-gray-200b transition" href={"/admin"}>
          Admin
        </Link>
        <Link
          className="hover:text-gray-200 transition"
          href={"/admin/dashboard"}
        >
          Dashboard
        </Link>
        <Link
          className="hover:text-gray-200 transition"
          href={"/admin/products"}
        >
          Products
        </Link>

        <Link
          className="hover:text-gray-200 transition"
          href={"/admin/products"}
        >
          Products
        </Link>
        <Link className="hover:text-gray-200 transition" href={"/admin/carts"}>
          Cart
        </Link>
        <Link
          className="hover:text-gray-200 transition"
          href={"/admin/newproduct"}
        >
          New Products
        </Link>
        <Link
          className="hover:text-gray-200 transition"
          href={"/admin/new-client-product"}
        >
          New client Products
        </Link>
      </div>
      {children}
    </div>
  );
}
