import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-50px)]">
      <h1 className="text-4xl font-bold">Welcome</h1>
      <p className="text-lg text-gray-600 py-2">
        This is a simple demo for GitHub OAuth2(access token flow).
      </p>
      <p className="text-sm text-gray-500 px-4">
        If you are not looged in, you could click the button on the top right to proceed,
      </p>
      <p className="text-sm text-gray-500 px-4">
        so that the header bar could show your username and avatar.
      </p>
      <p className="text-sm text-gray-500 px-4">
        After login,{" "}
        <Link href="/products" className="text-blue-500">
          /products
        </Link>{" "}
        is available.
      </p>
    </div>
  );
}
