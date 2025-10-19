import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const CodePalleteCard = ({ content }: {content:string}) => {
  return (
    <SyntaxHighlighter language="javascript" style={atomOneDark}>
      {content.length > 150 ? content.slice(0, 700) + "..." : content}
    </SyntaxHighlighter>
  );
};

export default CodePalleteCard;
