
export default function MotherChildSticker() {
    return (
        <div className="w-full max-w-[440px] mx-auto mother-sticker">
            <svg
                viewBox="0 0 440 440"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
                fill="none"
                role="img"
                aria-label="نماد مدرن مادر و کودک"
            >
                <defs>
                    <linearGradient id="mother-bg" x1="70" y1="40" x2="370" y2="400">
                        <stop stopColor="#F8F4FA" />
                        <stop offset="1" stopColor="#EAE4F1" />
                    </linearGradient>

                    <linearGradient id="mother-purple" x1="115" y1="80" x2="310" y2="390">
                        <stop stopColor="#AFA0C8" />
                        <stop offset="1" stopColor="#62527A" />
                    </linearGradient>

                    <linearGradient id="mother-sage" x1="250" y1="170" x2="350" y2="340">
                        <stop stopColor="#C2D2C6" />
                        <stop offset="1" stopColor="#829F8B" />
                    </linearGradient>

                    <filter id="mother-shadow" x="-30%" y="-30%" width="160%" height="160%">
                        <feDropShadow
                            dx="0"
                            dy="12"
                            stdDeviation="13"
                            floodColor="#302B36"
                            floodOpacity="0.10"
                        />
                    </filter>

                    <clipPath id="mother-circle">
                        <circle cx="220" cy="220" r="185" />
                    </clipPath>
                </defs>

                {/* Background */}
                <circle cx="220" cy="220" r="211" fill="#FBF9F6" />

                <circle
                    cx="220"
                    cy="220"
                    r="195"
                    fill="url(#mother-bg)"
                />

                <circle
                    cx="220"
                    cy="220"
                    r="181"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="2 9"
                />

                <g clipPath="url(#mother-circle)">

                    {/* Soft abstract background shape */}
                    <ellipse
                        cx="220"
                        cy="270"
                        rx="145"
                        ry="135"
                        fill="#AFA0C8"
                        opacity="0.10"
                    />

                    <g filter="url(#mother-shadow)">

                        {/* Mother's outer silhouette */}
                        <path
                            d="
                                M100 405
                                C105 350 124 302 153 266
                                C178 235 195 204 190 160
                                C185 115 211 82 248 77
                                C285 72 318 99 321 137
                                C325 173 306 203 279 222
                                C312 242 340 281 356 328
                                C368 361 376 393 378 425
                                H100Z
                            "
                            fill="url(#mother-purple)"
                            stroke="white"
                            strokeWidth="9"
                            strokeLinejoin="round"
                        />

                        {/* Mother's head / hijab inner silhouette */}
                        <path
                            d="
                                M191 157
                                C191 113 215 88 249 88
                                C283 88 304 113 302 151
                                C300 185 280 210 250 213
                                C218 216 193 190 191 157Z
                            "
                            fill="#FBF9F6"
                            opacity="0.96"
                        />

                        {/* Abstract face profile */}
                        <path
                            d="
                                M278 115
                                C293 135 293 163 280 184
                                C270 199 258 207 242 210
                                C263 220 282 213 298 198
                                C318 180 328 152 318 124
                                C310 99 289 82 264 79
                                C277 89 284 101 278 115Z
                            "
                            fill="#62527A"
                            opacity="0.95"
                        />

                        {/* Baby head */}
                        <path
                            d="
                                M248 222
                                C248 195 269 176 296 178
                                C324 179 342 201 338 228
                                C334 254 315 271 290 269
                                C265 267 248 248 248 222Z
                            "
                            fill="#FBF9F6"
                            stroke="white"
                            strokeWidth="7"
                        />

                        {/* Baby hair */}
                        <path
                            d="
                                M250 220
                                C248 194 267 174 292 173
                                C315 172 336 188 340 211
                                C321 208 308 197 301 187
                                C288 207 270 217 250 220Z
                            "
                            fill="#62527A"
                        />

                        {/* Baby body */}
                        <path
                            d="
                                M245 263
                                C265 246 300 246 322 264
                                C345 284 354 318 343 350
                                C330 385 295 402 263 389
                                C231 376 214 344 219 309
                                C222 290 231 274 245 263Z
                            "
                            fill="url(#mother-sage)"
                            stroke="white"
                            strokeWidth="8"
                            strokeLinejoin="round"
                        />

                        {/* Baby's little face */}
                        <path
                            d="M269 224C275 230 282 230 288 224"
                            stroke="#62527A"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                        />

                        <path
                            d="M306 224C312 230 319 230 325 224"
                            stroke="#62527A"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                        />

                        <path
                            d="M287 240C294 246 301 246 307 240"
                            stroke="#C47E7C"
                            strokeWidth="3"
                            strokeLinecap="round"
                        />

                        {/* Mother's embracing arm */}
                        <path
                            d="
                                M132 292
                                C163 264 197 271 222 298
                                C246 325 264 345 299 349
                            "
                            stroke="white"
                            strokeWidth="34"
                            strokeLinecap="round"
                        />

                        <path
                            d="
                                M132 292
                                C163 264 197 271 222 298
                                C246 325 264 345 299 349
                            "
                            stroke="#D9CDE8"
                            strokeWidth="24"
                            strokeLinecap="round"
                        />

                        {/* Mother's hand */}
                        <path
                            d="
                                M282 340
                                C296 327 313 333 321 345
                                C330 358 320 373 306 374
                                C292 375 280 360 275 350
                            "
                            fill="#EBD0BF"
                            stroke="white"
                            strokeWidth="6"
                        />

                        {/* Second embracing arm */}
                        <path
                            d="
                                M326 280
                                C355 300 360 329 343 352
                                C331 368 316 370 305 360
                            "
                            stroke="white"
                            strokeWidth="29"
                            strokeLinecap="round"
                        />

                        <path
                            d="
                                M326 280
                                C355 300 360 329 343 352
                                C331 368 316 370 305 360
                            "
                            stroke="#EBD0BF"
                            strokeWidth="20"
                            strokeLinecap="round"
                        />

                        {/* Small heart detail on baby's blanket */}
                        <path
                            d="
                                M269 315
                                C269 307 279 305 284 313
                                C289 305 299 307 299 315
                                C299 325 284 334 284 334
                                C284 334 269 325 269 315Z
                            "
                            fill="white"
                            opacity="0.9"
                        />
                    </g>

                    {/* Minimal decorative geometry */}
                    <circle cx="105" cy="170" r="5" fill="#9EB7A5" />
                    <circle cx="351" cy="153" r="5" fill="#AFA0C8" />
                    <circle cx="365" cy="290" r="4" fill="#9EB7A5" />

                    <path
                        d="M100 235L105 247L117 252L105 257L100 269L95 257L83 252L95 247Z"
                        fill="#AFA0C8"
                    />

                    <path
                        d="M350 205L354 215L364 219L354 223L350 233L346 223L336 219L346 215Z"
                        fill="#9EB7A5"
                    />

                </g>

                {/* Circular frame */}
                <circle
                    cx="220"
                    cy="220"
                    r="210"
                    stroke="white"
                    strokeWidth="3"
                />
            </svg>

            <style jsx>{`
                .mother-sticker {
                    animation: motherFloat 5s ease-in-out infinite;
                    transform-origin: center;
                }

                @keyframes motherFloat {
                    0%, 100% {
                        transform: translateY(0);
                    }

                    50% {
                        transform: translateY(-6px);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .mother-sticker {
                        animation: none;
                    }
                }
            `}</style>
        </div>
    );
}
