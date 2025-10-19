import TextInput from "./_components/TextInput";

const ChatWithAi = () => {
  return (
    <div className="w-full flex flex-col h-screen pt-12 bg-red-500  items-center justify-center ">
      {/*********** Ai TopBare ************** */}
      <section className="flex flex-1 w-full bg-green-800">
        <p>lmml</p>
      </section>

      <TextInput />
    </div>
  );
};

export default ChatWithAi;
