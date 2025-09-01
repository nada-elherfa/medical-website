import CategoryList from "../_component/CategoryList";


export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-4">

      <div className="hidden md:block">
        {/*category*/}
        <CategoryList/>
      </div>

      <div className="col-span-3">{children}</div>
    </div>

  );
}
