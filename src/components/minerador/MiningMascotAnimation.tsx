
'use client';
import Image from "next/image";
import { Gem } from 'lucide-react';

export function MiningMascotAnimation() {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center text-center animate-fade-in-up">
             <style jsx>{`
                @keyframes mascot-hammer {
                    0%, 100% { transform: translateY(0) rotate(0); }
                    50% { transform: translateY(-20px) rotate(-35deg); }
                }
                @keyframes rock-shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
                    20%, 40%, 60%, 80% { transform: translateX(2px); }
                }
                 @keyframes spark-burst {
                    0% { transform: scale(0); opacity: 1; }
                    100% { transform: scale(1.5); opacity: 0; }
                }
                 @keyframes gem-pop {
                    0% { transform: translateY(0) scale(0); opacity: 0; }
                    50% { opacity: 1; }
                    100% { transform: translateY(-60px) scale(1) rotate(360deg); opacity: 0; }
                }

                .animate-mascot-hammer { animation: mascot-hammer 0.5s ease-in-out infinite; }
                .animate-rock-shake { animation: rock-shake 0.5s linear infinite; }
                .animate-spark-burst { animation: spark-burst 0.5s ease-out forwards; }
                .animate-gem-pop { animation: gem-pop 1s ease-out forwards; }
            `}</style>
            
            <div className="relative w-48 h-48">
                {/* Rock */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-rock-shake">
                    <Image 
                        src="https://i.imgur.com/G5BfA9f.png"
                        alt="Rocha"
                        width={80}
                        height={80}
                    />
                     {/* Sparks and Gems */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="absolute animate-spark-burst" style={{ animationDelay: '0.1s' }}>
                            <div className="w-10 h-10 bg-primary rounded-full blur-lg"></div>
                        </div>
                        <Gem className="absolute w-5 h-5 text-amber-300 animate-gem-pop" style={{ animationDelay: '0.2s', left: '-20px' }} />
                        <Gem className="absolute w-6 h-6 text-primary animate-gem-pop" style={{ animationDelay: '0.3s', top: '-15px' }} />
                        <Gem className="absolute w-4 h-4 text-white animate-gem-pop" style={{ animationDelay: '0.4s', right: '-20px' }} />
                    </div>
                </div>

                 {/* Mascot */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48">
                    <div className="absolute bottom-0 left-[-60px] animate-mascot-hammer">
                        <Image 
                            src="https://i.imgur.com/mYvN0xM.png"
                            alt="Mascote Minerador"
                            width={160}
                            height={160}
                        />
                    </div>
                </div>
            </div>

            <h3 className="font-bold text-lg text-white mt-4">Minerando as melhores ofertas...</h3>
        </div>
    )
}
