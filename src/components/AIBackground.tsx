const AIBackground = () => {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-paper">
            {/* One soft glow behind the hero */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-blue-500/10 blur-[120px]"></div>

            {/* Dot grid */}
            <div
                className="absolute inset-0 bg-dots"
                style={{
                    backgroundSize: '28px 28px',
                    maskImage: 'linear-gradient(to bottom, black 0%, black 55%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 55%, transparent 100%)',
                }}
            ></div>
        </div>
    );
};

export default AIBackground;
