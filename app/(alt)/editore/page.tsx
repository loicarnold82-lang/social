
import EditorPanel from "./_component/editore-pannel";
import Header from "./_component/header";
import OutPutDrawer from "./_component/out-put-drawer";



export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="max-w-[1800px] mx-auto ">
        <Header />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <EditorPanel />
          

        </div>
      </div>
      <OutPutDrawer/>
    </div>

  );
}
