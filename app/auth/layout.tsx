
export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <main dir="rtl" className="min-h-screen bg-[#FBF9F6]">
            {children}
        </main>
    );
}
