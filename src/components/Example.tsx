interface ExampleProps {
  title: string
  description?: string
}

export default function Example({ title, description }: ExampleProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mt-2 text-gray-600">{description}</p>}
    </div>
  )
}
