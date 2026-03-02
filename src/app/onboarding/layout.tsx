export default function OnboardingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex flex-col min-h-screen px-6 py-12 animate-fade-in">
            <div className="flex-1 max-w-sm mx-auto w-full">
                {children}
            </div>
        </div>
    );
}
