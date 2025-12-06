export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-primary/40 animate-spin"></div>
        <div
          className="absolute inset-1.5 rounded-full border-3 border-transparent border-b-accent border-l-accent/40 animate-spin"
          style={{ animationDirection: "reverse", animationDuration: "0.8s" }}
        ></div>
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/5 to-accent/5"></div>
      </div>
    </div>
  )
}
