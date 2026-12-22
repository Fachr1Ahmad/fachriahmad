// Renders "**keyword**" from content.ts as bold full-colour text; the rest inherits the muted colour.
export function Emphasis({ text }: { text: string }) {
    return text.split('**').map((part, i) =>
        i % 2 === 1 ? (
            <strong key={i} className="font-bold text-fg">
                {part}
            </strong>
        ) : (
            part
        ),
    );
}
