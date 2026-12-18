import { Fragment } from 'react';

/**
 * Renderizador simples para o conteudo dos artigos.
 * Suporta titulos (## e ###), listas com "-" e paragrafos.
 */
export function ArticleBody({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="prose-vitrano">
      {blocks.map((block, index) => {
        if (block.startsWith('### ')) {
          return <h3 key={index}>{block.slice(4)}</h3>;
        }
        if (block.startsWith('## ')) {
          return <h2 key={index}>{block.slice(3)}</h2>;
        }
        if (block.split('\n').every((line) => line.trimStart().startsWith('- '))) {
          return (
            <ul key={index}>
              {block.split('\n').map((line, lineIndex) => (
                <li key={lineIndex}>{line.trimStart().slice(2)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index}>
            {block.split('\n').map((line, lineIndex, lines) => (
              <Fragment key={lineIndex}>
                {line}
                {lineIndex < lines.length - 1 ? <br /> : null}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
