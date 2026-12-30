/* All course content: topics, exam questions, mock exam and accuracy notes. LaTeX goes between $...$. */
window.DATA = {
  "topics": [
    {
      "id": "std2d",
      "ch": 1,
      "sec": "1.1",
      "title": "Standard 2D functions",
      "goal": 1,
      "week": 1,
      "src": "Reader §1.1, Summary 1-1",
      "explain": "\n<p>Almost every sketch, contour plot and integration base in this course is built from five 2D shapes. If you recognise them on sight you save minutes on every exam question, because contour lines and traces turn out to be these same shapes.</p>\n<p>For a line, parabola and hyperbola always start with the intersections: the $y$-axis via $y(0)$ and the $x$-axis by setting $y=0$.</p>\n<ul>\n<li><b>Line</b> $y=ax+b$: passes through $(0,b)$, slope $y'(x)=a$, crosses the $x$-axis at $x=-b/a$.</li>\n<li><b>Parabola</b> $y=ax^2+bx+c$: $y(0)=c$, extreme value at $x=-\\tfrac{b}{2a}$ (where $y'=2ax+b=0$). The discriminant $D=b^2-4ac$ gives 0, 1 or 2 $x$-intercepts: $x=-\\tfrac{b}{2a}\\pm\\tfrac{\\sqrt{D}}{2a}$.</li>\n<li><b>Hyperbola</b> $y=\\dfrac{a}{x+b}+c$: vertical asymptote $x=-b$, horizontal asymptote $y=c$, nearest distance from the asymptote crossing to the curve $l=\\sqrt{2|a|}$. $a>0$: branches upper right and lower left; $a<0$: upper left and lower right.</li>\n<li><b>Ellipse</b> $\\dfrac{(x-a)^2}{p^2}+\\dfrac{(y-b)^2}{q^2}=1$: centre $(a,b)$, horizontal radius $p$, vertical radius $q$.</li>\n<li><b>Circle</b> $(x-a)^2+(y-b)^2=R^2$: the ellipse with $p=q=R$.</li>\n</ul>\n<p>Exam equations are rarely \"gift wrapped\". Expect to complete the square ($x^2-4x = (x-2)^2-4$) or rewrite a fraction ($\\tfrac{2x+1}{x-1}=2+\\tfrac{3}{x-1}$) before you can read off the properties.</p>\n",
      "formulas": [
        "y=ax^2+bx+c:\\quad x_{ext}=-\\frac{b}{2a},\\quad x_{1,2}=-\\frac{b}{2a}\\pm\\frac{\\sqrt{b^2-4ac}}{2a}",
        "y=\\frac{a}{x+b}+c:\\quad x=-b,\\; y=c,\\; l=\\sqrt{2|a|}",
        "\\frac{(x-a)^2}{p^2}+\\frac{(y-b)^2}{q^2}=1"
      ],
      "example": {
        "q": "Sketch $y=\\dfrac{-4}{x-1}+2$ and give its characteristic features.",
        "sol": "<p>Standard form $\\frac{a}{x+b}+c$ with $a=-4$, $b=-1$, $c=2$.</p>\n<ul><li>Vertical asymptote $x=1$, horizontal asymptote $y=2$.</li>\n<li>$a<0$: branches in the upper left and lower right of the asymptote crossing $(1,2)$.</li>\n<li>Nearest distance $l=\\sqrt{2\\cdot 4}=2\\sqrt2$.</li>\n<li>$y(0)=4+2=6$. Setting $y=0$: $\\frac{4}{x-1}=2\\Rightarrow x=3$.</li></ul>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Give vertex and $x$-intercepts of $y=2x^2-8x+6$.",
          "hint": "Use $x=-b/2a$ and the discriminant.",
          "sol": "$x_{ext}=8/4=2$, $y(2)=-2$, so the minimum is $(2,-2)$. $D=64-48=16$, $x=2\\pm\\frac{4}{4}$: intercepts $x=1$ and $x=3$. $y(0)=6$."
        },
        {
          "d": 1,
          "q": "Give the asymptotes, intercepts and nearest distance of $y=\\dfrac{3}{x-2}+1$.",
          "hint": "Match to $\\frac{a}{x+b}+c$: here $b=-2$.",
          "sol": "$x=2$ and $y=1$. $a=3>0$: upper right and lower left. $l=\\sqrt6$. $y(0)=-\\tfrac32+1=-\\tfrac12$; $y=0\\Rightarrow \\frac{3}{x-2}=-1\\Rightarrow x=-1$."
        },
        {
          "d": 2,
          "q": "Recognise $4x^2+9y^2-16x+18y=11$.",
          "hint": "Complete the squares in $x$ and in $y$, then divide by the right-hand side.",
          "sol": "$4(x-2)^2-16+9(y+1)^2-9=11\\Rightarrow 4(x-2)^2+9(y+1)^2=36\\Rightarrow \\frac{(x-2)^2}{3^2}+\\frac{(y+1)^2}{2^2}=1$. Ellipse, centre $(2,-1)$, $p=3$, $q=2$."
        },
        {
          "d": 2,
          "q": "Recognise $x^2+y^2+6x-4y=3$.",
          "hint": "$x^2+6x=(x+3)^2-9$.",
          "sol": "$(x+3)^2+(y-2)^2=3+9+4=16$: circle, centre $(-3,2)$, $R=4$."
        },
        {
          "d": 2,
          "q": "Write $y=\\dfrac{2x+1}{x-1}$ in standard hyperbola form and give the asymptotes.",
          "hint": "$2x+1=2(x-1)+3$.",
          "sol": "$y=\\frac{2(x-1)+3}{x-1}=\\frac{3}{x-1}+2$. Asymptotes $x=1$, $y=2$, $a=3>0$, $l=\\sqrt6$."
        },
        {
          "d": 3,
          "q": "Find the intersection points of $y=-x^2+5$ and $y=-2x+2$ and sketch the area they enclose with the $y$-axis for $x>0$. (2018 exam style)",
          "hint": "Set equal: $x^2-2x-3=0$.",
          "sol": "$-x^2+5=-2x+2\\Rightarrow x^2-2x-3=(x-3)(x+1)=0$, so $(-1,4)$ and $(3,-4)$. For $0\\le x\\le 3$ the parabola lies above the line; the area is bounded left by the $y$-axis."
        }
      ]
    },
    {
      "id": "std3d",
      "ch": 1,
      "sec": "1.2",
      "title": "Standard 3D surfaces",
      "goal": 1,
      "week": 1,
      "src": "Reader §1.2, Example 1-2; paraboloid, cone and hyperboloid from exams",
      "flag": "The reader's summary table only lists planes, ellipsoids and spheres. Paraboloids (2024, 2025), the cone (2024) and the hyperboloid (2026) are asked in exams, so they are added here.",
      "explain": "\n<p>The 3D versions of the standard shapes:</p>\n<ul>\n<li><b>Plane</b> $z=ax+by+c$: slope $a$ in $x$-direction, slope $b$ in $y$-direction, $z(0,0)=c$.</li>\n<li><b>Ellipsoid</b> $\\dfrac{(x-a)^2}{p^2}+\\dfrac{(y-b)^2}{q^2}+\\dfrac{(z-c)^2}{r^2}=1$: centre $(a,b,c)$, radii $p,q,r$ in $x,y,z$. A <b>sphere</b> if $p=q=r=R$.</li>\n<li><b>Half ellipsoid / half sphere</b>: $z=c\\pm r\\sqrt{1-\\dots}$. The sign of the root decides top half ($+$, $z\\ge c$) or bottom half ($-$, $z\\le c$).</li>\n<li><b>Paraboloid</b> $z=c\\pm\\big((x-a)^2+(y-b)^2\\big)$: bowl ($+$) or dome ($-$) with apex $(a,b,c)$, circular (or elliptic) contour lines.</li>\n<li><b>Cone</b> $z=c\\pm\\sqrt{(x-a)^2+(y-b)^2}$: vertex $(a,b,c)$, straight-line traces through the vertex.</li>\n<li><b>Hyperboloid sheet</b> $z=\\sqrt{k^2+x^2+y^2}$: squared, $z^2-x^2-y^2=k^2$; vertex $(0,0,k)$, looks like a cone with a rounded tip.</li>\n</ul>\n<p>The trick for any square root (Reader Example 1-2): isolate the root, note the range of $z$ that the sign forces, square both sides and collect all squares on one side.</p>\n<p>An exam answer to \"what is this shape?\" should name: the type, centre or vertex, radii, which half, the domain of $x$, $y$ and $z$, symmetry axes and the centre of mass if asked.</p>\n",
      "formulas": [
        "\\frac{(x-a)^2}{p^2}+\\frac{(y-b)^2}{q^2}+\\frac{(z-c)^2}{r^2}=1",
        "z=3-\\sqrt{4-(x-2)^2-(y-1)^2}\\;\\Rightarrow\\;(x-2)^2+(y-1)^2+(z-3)^2=2^2,\\;1\\le z\\le3"
      ],
      "example": {
        "q": "What surface is $z=3-\\sqrt{4-(x-2)^2-(y-1)^2}$? (Reader Example 1-2, 2018 exam)",
        "sol": "<p>$z-3=-\\sqrt{4-(x-2)^2-(y-1)^2}$, so $z-3\\le0$ and the root is at most 2: $1\\le z\\le 3$.</p>\n<p>Square: $(z-3)^2=4-(x-2)^2-(y-1)^2\\Rightarrow (x-2)^2+(y-1)^2+(z-3)^2=2^2$.</p>\n<p>Sphere with $R=2$, centre $(2,1,3)$; only the <b>lower half</b> ($1\\le z\\le3$). Domain: the disc $(x-2)^2+(y-1)^2\\le4$. Symmetry axis: the vertical line $x=2,y=1$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Recognise $(x-1)^2+y^2+(z+2)^2=9$.",
          "hint": "Compare with the sphere form.",
          "sol": "Sphere, centre $(1,0,-2)$, $R=3$."
        },
        {
          "d": 1,
          "q": "Describe the plane $z=2x-3y+6$: slopes and axis intercepts.",
          "hint": "Set two variables to zero at a time.",
          "sol": "Slope 2 in $x$, $-3$ in $y$. Intercepts: $(0,0,6)$, $(-3,0,0)$, $(0,2,0)$."
        },
        {
          "d": 2,
          "q": "Describe $z=1+\\sqrt{9-x^2-(y+1)^2}$, including domains.",
          "hint": "Isolate the root first: what does the + sign tell you about $z$?",
          "sol": "$(z-1)^2=9-x^2-(y+1)^2\\Rightarrow x^2+(y+1)^2+(z-1)^2=9$. Upper half of a sphere, centre $(0,-1,1)$, $R=3$. $1\\le z\\le4$, domain disc $x^2+(y+1)^2\\le9$, so $-3\\le x\\le3$, $-4\\le y\\le2$."
        },
        {
          "d": 2,
          "q": "Describe $z=-2\\sqrt{1-\\dfrac{x^2}{9}-\\dfrac{y^2}{4}}$.",
          "hint": "Divide by $-2$ before squaring.",
          "sol": "$\\frac{z^2}{4}=1-\\frac{x^2}{9}-\\frac{y^2}{4}\\Rightarrow\\frac{x^2}{3^2}+\\frac{y^2}{2^2}+\\frac{z^2}{2^2}=1$. Lower half of an ellipsoid, centre origin, radii $3,2,2$; $-2\\le z\\le0$."
        },
        {
          "d": 2,
          "q": "Describe $z=5-x^2-(y-2)^2$.",
          "hint": "What happens at $(0,2)$, and what are the contour lines?",
          "sol": "Paraboloid opening downwards, apex $(0,2,5)$ (the maximum). Contours $x^2+(y-2)^2=5-z$ are circles around $(0,2)$; it hits $z=0$ in a circle of radius $\\sqrt5$."
        },
        {
          "d": 3,
          "q": "Describe $x^2+\\tfrac14(y-1)^2=4-(z+1)^2$ (2025 exam style).",
          "hint": "Bring $(z+1)^2$ to the left and divide by 4.",
          "sol": "$\\frac{x^2}{4}+\\frac{(y-1)^2}{16}+\\frac{(z+1)^2}{4}=1$: full ellipsoid, centre $(0,1,-1)$, radii $p=2$, $q=4$, $r=2$. Domains $-2\\le x\\le2$, $-3\\le y\\le5$, $-3\\le z\\le1$. Symmetric about the line through the centre parallel to the $y$-axis."
        },
        {
          "d": 3,
          "q": "Describe $z=1+\\sqrt{x^2+y^2}$.",
          "hint": "Look at the trace $y=0$.",
          "sol": "For $y=0$: $z=1+|x|$, two straight lines. A cone with vertex $(0,0,1)$, opening upwards, axis the $z$-axis; circular contours $x^2+y^2=(z-1)^2$."
        }
      ]
    },
    {
      "id": "sketch",
      "ch": 1,
      "sec": "1.3",
      "title": "Sketching 3D graphs with traces",
      "goal": 1,
      "week": 1,
      "src": "Reader §1.3, Examples 1-3 to 1-5, Summary 1-2",
      "explain": "\n<p>When you cannot recognise a function, break the 3D sketch into three 2D sketches, one per coordinate plane:</p>\n<ul>\n<li>$xz$-plane: set $y=0$, gives $z$ as a function of $x$.</li>\n<li>$yz$-plane: set $x=0$, gives $z$ as a function of $y$.</li>\n<li>$xy$-plane: set $z=0$, gives a curve $y(x)$ on the floor (the zero contour line).</li>\n</ul>\n<p>These three curves are the intersections (\"traces\") of the surface with the coordinate planes. Draw each with numbers on the axes, then sketch the surface that passes through all three. Exams usually ask for the first octant ($x,y,z>0$) only.</p>\n<p>Typical trap: $z=0$ can give a hyperbola, as in $z=5-(y+1)(x+1)\\Rightarrow y=\\frac{5}{x+1}-1$. Recognise it with §1.1.</p>\n",
      "steps": [
        "Try to recognise the function.",
        "If you cannot, evaluate each plane individually: set one variable to zero and rewrite.",
        "Sketch each 2D line in its plane and add numbers.",
        "Sketch the surface through the 2D lines."
      ],
      "formulas": [
        "y=0:\\;z=f(x,0)\\qquad x=0:\\;z=f(0,y)\\qquad z=0:\\;f(x,y)=0"
      ],
      "example": {
        "q": "Sketch $z=5-(y+1)(x+1)$ in the first octant. (Reader Example 1-5, 2018 resit)",
        "sol": "<ul><li>$y=0$: $z=5-(x+1)=4-x$.</li><li>$x=0$: $z=5-(y+1)=4-y$.</li>\n<li>$z=0$: $(y+1)(x+1)=5\\Rightarrow y=\\frac{5}{x+1}-1$, a hyperbola through $(0,4)$ and $(4,0)$.</li></ul>\n<p>Draw the two straight lines from height 4 down to $x=4$ and $y=4$, connect them with the curved floor line. The surface sags below the flat plane through those lines.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Sketch $z=6-2x-3y$ in the first octant.",
          "hint": "Three straight lines.",
          "sol": "$y=0$: $z=6-2x$; $x=0$: $z=6-3y$; $z=0$: $y=2-\\tfrac23x$. A triangle with corners $(3,0,0)$, $(0,2,0)$, $(0,0,6)$."
        },
        {
          "d": 1,
          "q": "Sketch $x-3z=0$ (Reader exercise 1.1b).",
          "hint": "$y$ is missing: what does that mean?",
          "sol": "$z=\\frac{x}{3}$ for every $y$: a plane through the $y$-axis, rising with slope $\\tfrac13$ in $x$. Traces: $y=0$: $z=x/3$; $x=0$: $z=0$; $z=0$: $x=0$."
        },
        {
          "d": 2,
          "q": "Sketch $z=2x^2+y^2$ in the first octant (Reader 1.1c).",
          "hint": "Two parabolas, and the floor trace is a single point.",
          "sol": "$y=0$: $z=2x^2$; $x=0$: $z=y^2$; $z=0$: only $(0,0)$. A bowl (elliptic paraboloid), steeper in $x$."
        },
        {
          "d": 2,
          "q": "Sketch $z=x^2+xy$ in the first octant (Reader 1.1d).",
          "hint": "Factor for the $z=0$ trace.",
          "sol": "$y=0$: $z=x^2$; $x=0$: $z=0$ (the $y$-axis); $z=0$: $x(x+y)=0\\Rightarrow x=0$ or $y=-x$ (outside the first octant). Rises parabolically in $x$, faster for larger $y$."
        },
        {
          "d": 2,
          "q": "Sketch $z=4-\\sqrt{x+y}$ in the first octant (Reader 3c).",
          "hint": "Where does each trace reach $z=0$?",
          "sol": "$y=0$: $z=4-\\sqrt x$, reaches 0 at $x=16$. $x=0$: $z=4-\\sqrt y$, reaches 0 at $y=16$. $z=0$: $x+y=16$. Peak $(0,0,4)$."
        },
        {
          "d": 3,
          "q": "Sketch $z=6-(x+2)(y+1)$ in the first octant.",
          "hint": "Same pattern as the reader example, with a different shift.",
          "sol": "$y=0$: $z=6-(x+2)=4-x$. $x=0$: $z=6-2(y+1)=4-2y$. $z=0$: $y=\\frac{6}{x+2}-1$, hyperbola with asymptotes $x=-2$, $y=-1$, through $(0,2)$ and $(4,0)$."
        }
      ]
    },
    {
      "id": "contour",
      "ch": 1,
      "sec": "1.4",
      "title": "Contour plots",
      "goal": 1,
      "week": 1,
      "src": "Reader §1.4, Examples 1-6, 1-7, Summary 1-3",
      "explain": "\n<p>A contour line is the set of points where $z$ has one constant value: the intersection of the surface with the horizontal plane $z=c$, projected onto the $xy$-plane. A contour plot is several of these lines in one 2D diagram, like a hiking map.</p>\n<p>Work efficiently: rewrite the function <b>once</b> with $z$ still as a letter, then substitute each level. Usually you get either $y=f(x,z)$ or a standard shape (circle, ellipse, hyperbola) whose radii depend on $z$.</p>\n<p>Check the range first. For $z=\\sqrt{\\dots}$ only $z\\ge0$ exists; for a lower half sphere centred at height 3 only $1\\le z\\le3$ exists. A level outside the range has no contour line, and saying so earns points.</p>\n<p>Label every line with its $z$ value and mark intercepts or radii.</p>\n",
      "steps": [
        "Consider $z$ a constant and try to recognise the 2D function.",
        "If you cannot, rewrite $z=f(x,y)$ as $y=f(x,z)$.",
        "Substitute each $z$ value.",
        "Draw and label each contour line."
      ],
      "formulas": [
        "z=\\frac{100}{1+x^2+4y^2}\\;\\Rightarrow\\;\\frac{x^2}{\\frac{100-z}{z}}+\\frac{y^2}{\\frac{100-z}{4z}}=1"
      ],
      "example": {
        "q": "Sketch the contour lines of $z=\\dfrac{100}{1+x^2+4y^2}$ for $z=25,50,75$. (Reader Example 1-7)",
        "sol": "<p>Rewrite once: $x^2+4y^2=\\frac{100}{z}-1=\\frac{100-z}{z}$, so $\\frac{x^2}{p^2}+\\frac{y^2}{q^2}=1$ with $p=\\sqrt{\\frac{100-z}{z}}$, $q=\\frac p2$.</p>\n<table class=\"mini\"><tr><th>$z$</th><th>$p$</th><th>$q$</th></tr><tr><td>25</td><td>$\\sqrt3$</td><td>$\\tfrac12\\sqrt3$</td></tr><tr><td>50</td><td>1</td><td>$\\tfrac12$</td></tr><tr><td>75</td><td>$\\sqrt{1/3}$</td><td>$\\tfrac12\\sqrt{1/3}$</td></tr></table>\n<p>Three nested ellipses around $(0,0)$, the highest level innermost. The top of the \"mountain\" is $z(0,0)=100$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Contour lines of $z=4-x-y$ for $z=1,2,3$ (first octant).",
          "hint": "$y=4-z-x$.",
          "sol": "Parallel lines $y=3-x$, $y=2-x$, $y=1-x$. Equal spacing: the plane has a constant slope."
        },
        {
          "d": 1,
          "q": "Contour lines of $z=\\sqrt{16-x^2-y^2}$ for $z=1,2,3$.",
          "hint": "Square both sides.",
          "sol": "$x^2+y^2=16-z^2$: circles with radius $\\sqrt{15}\\approx3.87$, $\\sqrt{12}\\approx3.46$, $\\sqrt7\\approx2.65$. Lines get closer towards the edge: steeper there."
        },
        {
          "d": 2,
          "q": "Contour lines of $z=\\dfrac{60}{2+x^2+3y^2}$ for $z=5,10,20$.",
          "hint": "$x^2+3y^2=\\frac{60}{z}-2$.",
          "sol": "$z=5$: $x^2+3y^2=10$, $p=\\sqrt{10}$, $q=\\sqrt{10/3}$. $z=10$: $=4$, $p=2$, $q=2/\\sqrt3$. $z=20$: $=1$, $p=1$, $q=1/\\sqrt3$. Maximum $z=30$ at the origin."
        },
        {
          "d": 2,
          "q": "Contour lines of $z=3-(x+1)(y+2)$ for $z=-1$ and $z=1$.",
          "hint": "$y=\\frac{3-z}{x+1}-2$.",
          "sol": "$z=-1$: $y=\\frac{4}{x+1}-2$; $z=1$: $y=\\frac{2}{x+1}-2$. Both hyperbolas with asymptotes $x=-1$, $y=-2$; nearest distances $\\sqrt8$ and $2$."
        },
        {
          "d": 2,
          "q": "Contour lines of $z=4\\sin(x^2+y^2)$ for $z=1,2,3$ on $0\\le x,y\\le1$ (Reader 3d).",
          "hint": "$x^2+y^2=\\arcsin(z/4)$.",
          "sol": "Quarter circles with radius $\\sqrt{\\arcsin(1/4)}\\approx0.503$, $\\sqrt{\\pi/6}\\approx0.724$, $\\sqrt{\\arcsin(3/4)}\\approx0.921$. The second solution branch $\\pi-\\arcsin$ gives $x^2+y^2>2$, outside the square."
        },
        {
          "d": 3,
          "q": "Contour plot of $z=10-x^2-4(y-1)^2$ at $z=6$ and $z=9$ in one diagram.",
          "hint": "$x^2+4(y-1)^2=10-z$, divide to get the ellipse form.",
          "sol": "$z=6$: $\\frac{x^2}{4}+\\frac{(y-1)^2}{1}=1$, radii 2 and 1. $z=9$: $x^2+\\frac{(y-1)^2}{1/4}=1$, radii 1 and $\\tfrac12$. Both centred at $(0,1)$; the top $(0,1,10)$ is inside."
        }
      ]
    },
    {
      "id": "partial",
      "ch": 2,
      "sec": "2.1–2.2",
      "title": "Partial derivatives",
      "goal": 2,
      "week": 2,
      "src": "Reader §2.1, §2.2, Examples 2-1 to 2-3, Summary 2-1; second derivatives from Reader exercise 2.7 and exams",
      "explain": "\n<p>$\\dfrac{\\partial z}{\\partial x}$ is the slope of the surface when you walk in the $x$-direction with $y$ fixed; $\\dfrac{\\partial z}{\\partial y}$ the slope in the $y$-direction. In measurement and control the partial derivative is called the <b>sensitivity</b>: if $\\frac{\\partial z}{\\partial x}=200$, a small step $\\Delta x$ changes $z$ by about $200\\,\\Delta x$.</p>\n<p>Rule: treat every variable except the one you differentiate to as a constant, then use ordinary rules. You need the chain, product and quotient rules.</p>\n<p>A product $f(x)\\,g(y)$ splits cleanly: $\\frac{\\partial}{\\partial x}(f(x)g(y))=g(y)\\,f'(x)$. A mixed term like $xy$ makes $\\frac{\\partial z}{\\partial x}=y$ depend on $y$ too.</p>\n<p><b>Second derivatives</b>: $\\frac{\\partial^2 g}{\\partial t^2}=\\frac{\\partial}{\\partial t}\\big(\\frac{\\partial g}{\\partial t}\\big)$. Exams ask you to show a function satisfies a partial differential equation: compute each derivative, substitute, simplify to 0 (or to the other side).</p>\n",
      "steps": [
        "Consider all variables except the one you differentiate to as constants.",
        "Apply ordinary rules of differentiation (chain, product, quotient)."
      ],
      "formulas": [
        "\\frac{\\partial}{\\partial x}\\big(f(x)g(y)\\big)=g(y)\\frac{df}{dx}",
        "z=x^2\\cos(y^2):\\;\\frac{\\partial z}{\\partial x}=2x\\cos(y^2),\\;\\frac{\\partial z}{\\partial y}=-2x^2y\\sin(y^2)"
      ],
      "example": {
        "q": "Partial derivatives of $z=\\tfrac13x^3+2\\cos(2y)+xy$, and their values at $(2,\\pi)$. (Reader Examples 2-2, 2-3)",
        "sol": "<p>Term by term: $\\frac{\\partial z}{\\partial x}=x^2+0+y$, $\\frac{\\partial z}{\\partial y}=0-4\\sin(2y)+x$.</p>\n<p>At $(2,\\pi)$: $\\frac{\\partial z}{\\partial x}=4+\\pi$, $\\frac{\\partial z}{\\partial y}=-4\\sin(2\\pi)+2=2$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Find $z_x$ and $z_y$ for $z=x^3y^2+4x-y$.",
          "hint": "$y^2$ is a constant factor for $z_x$.",
          "sol": "$z_x=3x^2y^2+4$, $z_y=2x^3y-1$."
        },
        {
          "d": 1,
          "q": "Find both partials of $z=\\sin(2x-5y)$ and $z=\\ln(xy^2)$ (Reader 2.2).",
          "hint": "Chain rule; for ln, split $\\ln x+2\\ln y$.",
          "sol": "$\\sin$: $z_x=2\\cos(2x-5y)$, $z_y=-5\\cos(2x-5y)$. $\\ln$: $z_x=\\frac1x$, $z_y=\\frac2y$."
        },
        {
          "d": 2,
          "q": "Partials of $z=\\dfrac{y+1}{x+1}$ (Reader 2.1c).",
          "hint": "In $x$ it is $(y+1)(x+1)^{-1}$.",
          "sol": "$z_x=-\\frac{y+1}{(x+1)^2}$, $z_y=\\frac{1}{x+1}$."
        },
        {
          "d": 2,
          "q": "Partials of $z=\\sqrt{x+y^2}$ (Reader 2.2c).",
          "hint": "Chain rule with inner $x+y^2$.",
          "sol": "$z_x=\\frac{1}{2\\sqrt{x+y^2}}$, $z_y=\\frac{y}{\\sqrt{x+y^2}}$."
        },
        {
          "d": 2,
          "q": "$W=nRT\\ln\\left(\\frac{V_2}{V_1}\\right)$. Find $\\frac{\\partial W}{\\partial n}$, $\\frac{\\partial W}{\\partial V_1}$, $\\frac{\\partial W}{\\partial V_2}$ (Reader 2.5).",
          "hint": "$\\ln(V_2/V_1)=\\ln V_2-\\ln V_1$.",
          "sol": "$RT\\ln(V_2/V_1)$, $-\\frac{nRT}{V_1}$, $\\frac{nRT}{V_2}$."
        },
        {
          "d": 3,
          "q": "Show that $u=\\sin(x^2+y^2)$ satisfies $y\\frac{\\partial u}{\\partial x}-x\\frac{\\partial u}{\\partial y}=0$ (Reader 2.6).",
          "hint": "Compute both partials and substitute.",
          "sol": "$u_x=2x\\cos(x^2+y^2)$, $u_y=2y\\cos(x^2+y^2)$. $y u_x-xu_y=2xy\\cos(\\cdot)-2xy\\cos(\\cdot)=0$."
        },
        {
          "d": 3,
          "q": "Show that $f=\\sin^2(4x-10y+6z)$ solves $f_x+f_y+f_z=0$ (2022 exam).",
          "hint": "$\\frac{d}{du}\\sin^2u=2\\sin u\\cos u$.",
          "sol": "With $u=4x-10y+6z$: $f_x=8\\sin u\\cos u$, $f_y=-20\\sin u\\cos u$, $f_z=12\\sin u\\cos u$. Sum: $(8-20+12)\\sin u\\cos u=0$."
        },
        {
          "d": 3,
          "q": "$g(x,t)=e^{-3t}\\sin(2x-\\pi t)$. Find $g_x$, $g_t$ and $g_{tt}$.",
          "hint": "Product rule in $t$; the inner derivative of $2x-\\pi t$ to $t$ is $-\\pi$.",
          "sol": "With $u=2x-\\pi t$: $g_x=2e^{-3t}\\cos u$. $g_t=-e^{-3t}(3\\sin u+\\pi\\cos u)$. $g_{tt}=e^{-3t}\\big((9-\\pi^2)\\sin u+6\\pi\\cos u\\big)$."
        }
      ]
    },
    {
      "id": "tangent",
      "ch": 2,
      "sec": "2.3",
      "title": "The tangent plane",
      "goal": 2,
      "week": 2,
      "src": "Reader §2.3, Example 2-4, Summary 2-2",
      "explain": "\n<p>A tangent line touches $f(x)$ at $x=a$ with the same value and the same slope: $l(x)=f(a)+f'(a)(x-a)$. The tangent plane does the same in 3D at $(a,b)$: same height, same slope in $x$, same slope in $y$:</p>\n$$p(x,y)=z(a,b)+\\frac{\\partial z}{\\partial x}(a,b)\\,(x-a)+\\frac{\\partial z}{\\partial y}(a,b)\\,(y-b)$$\n<p>Simplified, every tangent plane has the form $p=c_1+c_2x+c_3y$. If your answer still contains $x^2$, $\\sqrt{\\cdot}$ or $xy$, you forgot to substitute the point into the partial derivatives.</p>\n<p>Always check the point is on the surface first: $z(a,b)$ must equal the given $z$. Exams give 2 points for that check.</p>\n<p>A tangent plane is the linear approximation of the function near the point, which is exactly what the total differential uses (§2.4).</p>\n",
      "steps": [
        "Write down the general equation of the tangent plane.",
        "Find $z(a,b)$, $z_x(a,b)$ and $z_y(a,b)$.",
        "Substitute and simplify to $p=c_1+c_2x+c_3y$."
      ],
      "formulas": [
        "p(x,y)=z(a,b)+z_x(a,b)(x-a)+z_y(a,b)(y-b)"
      ],
      "example": {
        "q": "Tangent plane to $z=\\sqrt{9-x^2-2y^2}$ at $(1,1,\\sqrt6)$. (Reader Example 2-4)",
        "sol": "<p>Check: $\\sqrt{9-1-2}=\\sqrt6$. ✓</p>\n<p>$z_x=\\tfrac12(9-x^2-2y^2)^{-1/2}(-2x)$, at $(1,1)$: $-\\frac1{\\sqrt6}$. $z_y=\\tfrac12(\\dots)^{-1/2}(-4y)$, at $(1,1)$: $-\\frac2{\\sqrt6}$.</p>\n<p>$p=\\sqrt6-\\frac1{\\sqrt6}(x-1)-\\frac2{\\sqrt6}(y-1)=\\sqrt6+\\frac3{\\sqrt6}-\\frac1{\\sqrt6}x-\\frac2{\\sqrt6}y$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Tangent plane of $z=4-x^2-y^2$ at $(1,1,2)$ (Reader 2.8).",
          "hint": "$z_x=-2x$, $z_y=-2y$.",
          "sol": "$p=2-2(x-1)-2(y-1)=6-2x-2y$."
        },
        {
          "d": 1,
          "q": "Tangent plane of $z=x^2y+3y$ at $(2,1)$.",
          "hint": "First compute $z(2,1)$.",
          "sol": "$z=7$, $z_x=2xy=4$, $z_y=x^2+3=7$. $p=7+4(x-2)+7(y-1)=4x+7y-8$."
        },
        {
          "d": 2,
          "q": "Is $(1,1,\\sqrt7)$ on $z=\\sqrt{9-x^2-y^2}$? If so, give the tangent plane. Same for $(0,0,3)$ (Reader 2.10).",
          "hint": "At the top of a sphere both partials vanish.",
          "sol": "Yes: $\\sqrt{9-2}=\\sqrt7$. $z_x=z_y=-\\frac1{\\sqrt7}$, $p=\\frac{1}{\\sqrt7}(9-x-y)$. At $(0,0,3)$: $p=3$, a horizontal plane on top of the sphere."
        },
        {
          "d": 2,
          "q": "Tangent plane of $z=\\ln(x^2+y^2)$ at $(1,0,0)$.",
          "hint": "$z_x=\\frac{2x}{x^2+y^2}$.",
          "sol": "$z_x=2$, $z_y=0$: $p=2(x-1)=2x-2$."
        },
        {
          "d": 2,
          "q": "Tangent plane of $z=\\dfrac{x}{1+y^2}$ at $(2,1,1)$.",
          "hint": "Quotient in $y$: $x\\cdot(1+y^2)^{-1}$.",
          "sol": "$z_x=\\frac12$, $z_y=-\\frac{2xy}{(1+y^2)^2}=-1$. $p=1+\\tfrac12(x-2)-(y-1)=\\tfrac12x-y+1$."
        },
        {
          "d": 3,
          "q": "The surface $(x-2)^2+xy^2-z^2-4=0$. Check $(5,2,5)$ lies on it and give the tangent plane there (Reader 2.9).",
          "hint": "Solve for $z=\\sqrt{(x-2)^2+xy^2-4}$ (positive root since $z=5$).",
          "sol": "$9+20-25-4=0$ ✓. $z_x=\\frac{2(x-2)+y^2}{2z}=\\frac{10}{10}=1$, $z_y=\\frac{2xy}{2z}=2$. $p=5+(x-5)+2(y-2)=x+2y-4$."
        }
      ]
    },
    {
      "id": "gradient",
      "ch": 2,
      "sec": "2.1 (application)",
      "title": "The gradient",
      "goal": 2,
      "week": 2,
      "src": "Named in Reader §2.1 as an application of partial derivatives; asked in 2018, 2018 resit, 2019 and 2022 exams",
      "flag": "The 2025 reader names the gradient as an application but does not work it out. The definition below is the standard one and matches how the older exams use it. It has not appeared in the 2024 to 2026 exams.",
      "explain": "\n<p>The gradient collects both partial derivatives in one vector in the $xy$-plane:</p>\n$$\\nabla z=\\left(\\frac{\\partial z}{\\partial x},\\;\\frac{\\partial z}{\\partial y}\\right)$$\n<ul>\n<li><b>Direction</b>: the direction of steepest ascent of the surface. It is perpendicular to the contour line through that point.</li>\n<li><b>Magnitude</b> $|\\nabla z|=\\sqrt{z_x^2+z_y^2}$: the slope in that steepest direction. A larger magnitude means $z$ changes faster.</li>\n<li>$\\nabla z=(0,0)$: the tangent plane is horizontal (top, bottom or saddle; see the next topic).</li>\n</ul>\n<p>Drawing it in a contour plot: start the arrow at the point $(a,b)$, point it towards higher contour levels, perpendicular to the contour line.</p>\n",
      "formulas": [
        "\\nabla z(a,b)=\\big(z_x(a,b),\\,z_y(a,b)\\big),\\qquad |\\nabla z|=\\sqrt{z_x^2+z_y^2}"
      ],
      "example": {
        "q": "Gradient of $z=5-(y+1)(x+1)$ at $A=(1,1.5)$ and $B=(-2,-4)$. (2018 resit)",
        "sol": "<p>$\\nabla z=\\big(-(y+1),\\,-(x+1)\\big)$.</p>\n<p>$A$: $(-2.5,-2)$, $|\\nabla z|\\approx3.2$. $B$: $(3,1)$, $|\\nabla z|\\approx3.16$.</p>\n<p>$A$ lies on contour $z=0$, $B$ on contour $z=2$. Each arrow points perpendicular to its hyperbola, towards higher $z$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "$\\nabla z$ and $|\\nabla z|$ for $z=x^2+3y^2$ at $(1,1)$.",
          "hint": "$z_x=2x$, $z_y=6y$.",
          "sol": "$(2,6)$, magnitude $\\sqrt{40}\\approx6.32$."
        },
        {
          "d": 1,
          "q": "For $z=x^2+y^2$ at $(3,4)$: compute $\\nabla z$ and explain its direction using the contour lines.",
          "hint": "The contours are circles around the origin.",
          "sol": "$\\nabla z=(6,8)$: points radially outward, perpendicular to the circle $x^2+y^2=25$, towards larger circles (higher $z$)."
        },
        {
          "d": 2,
          "q": "Gradient of $z=\\dfrac{100}{1+x^2+4y^2}$ at $(1,\\tfrac12)$.",
          "hint": "$z_x=-\\frac{200x}{(1+x^2+4y^2)^2}$.",
          "sol": "Denominator $D=3$. $z_x=-\\frac{200}{9}\\approx-22.2$, $z_y=-\\frac{800\\cdot\\frac12}{9}=-\\frac{400}{9}\\approx-44.4$. Points back towards the peak at the origin."
        },
        {
          "d": 2,
          "q": "For $z=x^2y$, at which of $(1,2)$ and $(2,1)$ does $z$ change fastest?",
          "hint": "Compare magnitudes.",
          "sol": "$\\nabla z=(2xy,x^2)$. $(1,2)$: $(4,1)$, $|\\cdot|=\\sqrt{17}$. $(2,1)$: $(4,4)$, $|\\cdot|=\\sqrt{32}$. Fastest at $(2,1)$."
        },
        {
          "d": 3,
          "q": "$u(x,y)=2\\left(\\frac{2y}{x}-\\frac{y^2}{x^2}\\right)$. Find $\\nabla u$ at $(1,1,2)$ and interpret (2018 exam).",
          "hint": "Compute carefully; the answer is special.",
          "sol": "$u_x=2\\left(-\\frac{2y}{x^2}+\\frac{2y^2}{x^3}\\right)=0$, $u_y=2\\left(\\frac2x-\\frac{2y}{x^2}\\right)=0$. $\\nabla u=(0,0)$: no direction of increase, the tangent plane $u=2$ is horizontal. Along every ray $y=kx$, $u=2(2k-k^2)$ peaks at $k=1$: $(1,1)$ is on a ridge."
        }
      ]
    },
    {
      "id": "extrema",
      "ch": 2,
      "sec": "2.2 (application)",
      "title": "Extremes and horizontal tangent planes",
      "goal": 2,
      "week": 2,
      "src": "Reader exercise 2.3; 2019 exam ex. 4, 2025 April Q1b",
      "flag": "The reader only treats this in exercise 2.3. Classifying max/min/saddle with second derivatives is not part of the course; exams ask for the coordinates.",
      "explain": "\n<p>At a top, a bottom or a saddle point the tangent plane is horizontal, so both slopes are zero:</p>\n$$\\frac{\\partial z}{\\partial x}=0\\quad\\text{and}\\quad\\frac{\\partial z}{\\partial y}=0$$\n<p>Solve this system for $(x,y)$, then compute $z$ to give full coordinates $(x,y,z)$.</p>\n<p>Solving the system is the hard part. Factor rather than divide: $12y(1-xy)=0$ gives $y=0$ <i>or</i> $xy=1$; dividing by $y$ loses a solution.</p>\n<p>On a bounded region (like the first octant) the extreme can also be on the edge: $z=3-x-y$ has no stationary point, but in the first octant its maximum is $(0,0,3)$.</p>\n<p>For standard shapes the extreme is the apex: $z=10-x^2-(y+3)^2$ has its maximum at $(0,-3,10)$, which you can read off directly.</p>\n",
      "formulas": [
        "z_x(x,y)=0,\\;z_y(x,y)=0\\;\\Rightarrow\\;(x,y)\\;\\Rightarrow\\;z(x,y)"
      ],
      "example": {
        "q": "Where does $f=x^4-4xy^3+6y^2-2$ have horizontal tangent planes? (2019 exam)",
        "sol": "<p>$f_x=4x^3-4y^3=0\\Rightarrow x=y$. $f_y=-12xy^2+12y=12y(1-xy)=0\\Rightarrow y=0$ or $xy=1$.</p>\n<p>With $x=y$: $y=0\\Rightarrow(0,0)$; $x^2=1\\Rightarrow(1,1)$ and $(-1,-1)$.</p>\n<p>$f(0,0)=-2$, $f(1,1)=1-4+6-2=1$, $f(-1,-1)=1-4+6-2=1$. Points: $(0,0,-2)$, $(1,1,1)$, $(-1,-1,1)$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Stationary point of $z=x^2+y^2-4x+6y$.",
          "hint": "Two separate linear equations.",
          "sol": "$2x-4=0$, $2y+6=0$: $(2,-3)$, $z=4+9-8-18=-13$. Minimum $(2,-3,-13)$ (bowl shape)."
        },
        {
          "d": 1,
          "q": "Does $z=3-x-y$ have extremes? What is the extreme in the first octant? (Reader 2.3)",
          "hint": "Partials are constant.",
          "sol": "$z_x=z_y=-1\\neq0$: no extremes. In the first octant the maximum is on the edge: $(0,0,3)$."
        },
        {
          "d": 2,
          "q": "Horizontal tangent planes of $f=x^3-3x+y^2$.",
          "hint": "$3x^2-3=0$.",
          "sol": "$x=\\pm1$, $y=0$: $(1,0,-2)$ and $(-1,0,2)$."
        },
        {
          "d": 2,
          "q": "Stationary point of $z=xy-x-2y$.",
          "hint": "$z_x=y-1$, $z_y=x-2$.",
          "sol": "$(2,1)$, $z=2-2-2=-2$: $(2,1,-2)$. (A saddle: rising one way, falling the other.)"
        },
        {
          "d": 3,
          "q": "Horizontal tangent planes of $f=x^3+y^3-3xy$.",
          "hint": "From the first equation $y=x^2$; substitute.",
          "sol": "$3x^2-3y=0\\Rightarrow y=x^2$; $3y^2-3x=0\\Rightarrow x^4=x\\Rightarrow x=0$ or $x=1$. Points $(0,0,0)$ and $(1,1,-1)$."
        }
      ]
    },
    {
      "id": "totaldiff",
      "ch": 2,
      "sec": "2.4",
      "title": "Total differential and error analysis",
      "goal": 2,
      "week": 3,
      "src": "Reader §2.4, Example 2-5, Summary 2-3, Appendix (short-cut)",
      "explain": "\n<p>The total differential combines small errors (or changes) in each input into the error of the output, weighting each by its sensitivity, the partial derivative:</p>\n$$e_z=\\frac{\\partial z}{\\partial x}(x_n,y_n)\\,e_x+\\frac{\\partial z}{\\partial y}(x_n,y_n)\\,e_y\\qquad\\text{or}\\qquad \\Delta z\\approx z_x\\Delta x+z_y\\Delta y$$\n<p><b>Maximum error</b> with $\\pm$ tolerances: pick the sign of each error so every term is positive, i.e. add the absolute values $|z_x|e_x+|z_y|e_y$. <b>Relative error</b>: divide by the nominal value $z_n$.</p>\n<p>Why not just compute exactly? Because the total differential shows which input contributes most, so you know which measurement to improve. Exams almost always ask this as part (b).</p>\n<p><b>Short-cut</b> (Reader appendix) for products of powers only: $z=C\\,x^{n_x}y^{n_y}\\Rightarrow \\dfrac{e_z}{z}=|n_x|\\dfrac{e_x}{x}+|n_y|\\dfrac{e_y}{y}$. Example: $F=\\frac{3EIw}{L^3}\\Rightarrow \\frac{e_F}{F}=\\frac{e_E}{E}+\\frac{e_I}{I}+\\frac{e_w}{w}+3\\frac{e_L}{L}$. Do not use it for sums like $\\frac{bv}{b+v}$.</p>\n<p><b>Is the approximation good?</b> The total differential is linear, so it is exact for planes and good when relative errors are small (a few %). With a 44% error in one input it is poor: check by computing the worst case exactly.</p>\n",
      "steps": [
        "Read the function, errors $e_x, e_y$ and nominal values $x_n, y_n$ from the text (rewrite so the asked quantity is on the left).",
        "Write the total differential $e_z=z_x(x_n,y_n)e_x+z_y(x_n,y_n)e_y$.",
        "Derive all partial derivatives.",
        "Substitute nominal values.",
        "For ± errors choose each sign so the term is positive.",
        "Calculate the total differential.",
        "Relative error: divide by $z_n=z(x_n,y_n)$."
      ],
      "formulas": [
        "e_z=|z_x|e_x+|z_y|e_y,\\qquad \\frac{e_z}{z_n}",
        "z=x^{n_x}y^{n_y}:\\;\\frac{e_z}{z}=|n_x|\\frac{e_x}{x}+|n_y|\\frac{e_y}{y}"
      ],
      "example": {
        "q": "$U=(30\\pm0.05)$ V, $R=(2.5\\pm0.03)\\,\\Omega$. Maximum relative error of $I$. (Reader Example 2-5, 2018 exam)",
        "sol": "<p>Rewrite: $I=\\frac UR$. $I_U=\\frac1R=\\frac25$, $I_R=-\\frac U{R^2}=-\\frac{24}5$.</p>\n<p>$e_I=\\frac25\\cdot0.05+\\frac{24}5\\cdot0.03=0.02+0.144=0.164$ A.</p>\n<p>$I_n=12$ A, relative error $\\frac{0.164}{12}\\approx1.37\\%$. Short-cut check: $\\frac{0.05}{30}+\\frac{0.03}{2.5}=0.17\\%+1.2\\%$. The resistance dominates.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Total differential of $z=x^2y^4$ at $(1,2)$ (Reader 3.1a).",
          "hint": "$z_x=2xy^4$, $z_y=4x^2y^3$.",
          "sol": "$dz=32\\,dx+32\\,dy$."
        },
        {
          "d": 1,
          "q": "$E=\\tfrac12mv^2$, $v=10\\pm1$ m/s, $m=3\\pm0.2$ kg. Maximum absolute error in $E$ (Reader 3.3).",
          "hint": "$E_m=\\tfrac12v^2$, $E_v=mv$.",
          "sol": "$dE=50\\cdot0.2+30\\cdot1=10+30=40$ J (nominal $E=150$ J, so 26.7%)."
        },
        {
          "d": 2,
          "q": "$z=xy^2$ from $P(2,1)$ to $Q(2.1,0.9)$: exact change and total-differential estimate.",
          "hint": "$dx=0.1$, $dy=-0.1$.",
          "sol": "Exact: $2.1\\cdot0.81-2=-0.299$. Estimate: $y^2dx+2xy\\,dy=0.1-0.4=-0.3$. Very close because the steps are small."
        },
        {
          "d": 2,
          "q": "$p=1+\\frac{x}{100}-\\frac{2y}{100}+\\frac{3z}{1000}$. Compare the exact and estimated change from $Q(1,2,1)$ to $R(1.05,2.05,1.05)$ (Reader 3.2).",
          "hint": "$p$ is linear.",
          "sol": "$p(Q)=0.973$. Exact: $0.0005-0.001+0.00015=-0.00035$. Total differential gives the same, $-0.00035$: it is exact for linear functions. (The reader lists $0.00035$ without the minus sign.)"
        },
        {
          "d": 2,
          "q": "Wire resistance $R=\\frac{4\\rho L}{\\pi d^2}$. $L=2.00\\pm0.01$ m, $d=0.50\\pm0.01$ mm. Maximum relative error of $R$?",
          "hint": "Product of powers: $L^1d^{-2}$.",
          "sol": "$\\frac{e_R}{R}=\\frac{0.01}{2}+2\\cdot\\frac{0.01}{0.5}=0.5\\%+4\\%=4.5\\%$. The diameter dominates."
        },
        {
          "d": 3,
          "q": "Torsion stress $\\tau=\\frac{16T}{\\pi d^3}$. $T=50\\pm1$ Nm, $d=20\\pm0.2$ mm. Maximum relative error, and which measurement should improve?",
          "hint": "Short-cut with powers 1 and $-3$.",
          "sol": "$\\frac{1}{50}+3\\cdot\\frac{0.2}{20}=2\\%+3\\%=5\\%$. The diameter contributes most (3%), so measure $d$ more accurately."
        },
        {
          "d": 3,
          "q": "Parallel resistors $R=\\frac{R_1R_2}{R_1+R_2}$, $R_1=100\\pm2\\,\\Omega$, $R_2=300\\pm3\\,\\Omega$. Maximum relative error of $R$.",
          "hint": "Not a product of powers: use partial derivatives. $\\frac{\\partial R}{\\partial R_1}=\\frac{R_2^2}{(R_1+R_2)^2}$.",
          "sol": "$R_n=75$. $R_{R_1}=\\frac{9}{16}$, $R_{R_2}=\\frac1{16}$. $e_R=\\frac9{16}\\cdot2+\\frac1{16}\\cdot3=1.3125\\,\\Omega$, relative $1.75\\%$."
        },
        {
          "d": 3,
          "q": "$w=\\frac{FL^3}{3EI}$; $w=10$ cm, $L=1\\pm0.1$ m, $I=0.04\\pm0.002$ m⁴, $E=100$ MPa. Maximum relative error in $F$ (Reader 3.4, 2019 exam).",
          "hint": "$F=\\frac{3EIw}{L^3}$.",
          "sol": "$\\frac{e_F}{F}=\\frac{e_I}{I}+3\\frac{e_L}{L}=0.05+0.3=35\\%$. With partials: $dF=3.6\\cdot10^6\\cdot0.1+3.0\\cdot10^7\\cdot0.002=4.2\\cdot10^5$ N, $F_n=1.2\\cdot10^6$ N."
        }
      ]
    },
    {
      "id": "dblconst",
      "ch": 3,
      "sec": "3.1–3.2",
      "title": "Double integrals with constant limits",
      "goal": 3,
      "week": 4,
      "src": "Reader §3.1, §3.2, Example 3-1",
      "explain": "\n<p>A single integral gives the area under $y=f(x)$. A double integral gives the <b>volume under $z=f(x,y)$</b> above a region in the $xy$-plane, the <b>base</b>: the top view of the volume.</p>\n$$V=\\int_{x_l}^{x_u}\\int_{y_l}^{y_u}f(x,y)\\,dy\\,dx$$\n<p>Solve from the inside out. The inner integral treats the other variable as a constant, exactly like partial derivatives. Its result goes into the outer integral.</p>\n<p>With constant limits the base is a rectangle and the order does not matter. Pick the order that makes the inner integral easiest: in Example 3-1 integrating $\\cos(2y)$ first avoids a product.</p>\n<p>A negative result means the surface lies below the $xy$-plane on part of the base.</p>\n",
      "formulas": [
        "\\int_1^3\\!\\int_1^2 yx^3\\,dx\\,dy=\\int_1^3 \\tfrac{15}{4}y\\,dy=15"
      ],
      "example": {
        "q": "Volume under $z=2\\cos(2y)\\,x+\\frac{4x^2}{\\pi}$ for $2\\le x\\le3$, $0\\le y\\le\\frac\\pi4$. (Reader Example 3-1)",
        "sol": "<p>Inner (to $y$): $\\left[\\sin(2y)x+\\frac{4x^2}{\\pi}y\\right]_0^{\\pi/4}=x+x^2$.</p>\n<p>Outer: $\\int_2^3(x+x^2)\\,dx=\\left[\\tfrac12x^2+\\tfrac13x^3\\right]_2^3=\\tfrac92+9-2-\\tfrac83=\\tfrac{53}{6}$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "$\\displaystyle\\int_0^2\\!\\int_0^1x^2y\\,dy\\,dx$ (Reader 4.1a).",
          "hint": "Inner gives $\\tfrac12x^2$.",
          "sol": "$\\int_0^2\\tfrac12x^2dx=\\tfrac43$."
        },
        {
          "d": 1,
          "q": "Volume under $z=6-x-2y$ over $0\\le x\\le2$, $0\\le y\\le1$.",
          "hint": "Inner over $y$: $6y-xy-y^2$.",
          "sol": "Inner: $6-x-1=5-x$. Outer: $\\int_0^2(5-x)dx=10-2=8$."
        },
        {
          "d": 2,
          "q": "$\\displaystyle\\int_0^2\\!\\int_0^{\\pi/2}\\sqrt x\\cos y\\,dy\\,dx$ (Reader 4.1b).",
          "hint": "It factors: $\\int\\sqrt x\\,dx\\cdot\\int\\cos y\\,dy$.",
          "sol": "$\\int_0^{\\pi/2}\\cos y\\,dy=1$; $\\int_0^2\\sqrt x\\,dx=\\tfrac23\\cdot2^{3/2}=\\tfrac43\\sqrt2$."
        },
        {
          "d": 2,
          "q": "$\\displaystyle\\int_1^3\\!\\int_1^2 yx^3\\,dx\\,dy$ in both orders.",
          "hint": "Rectangular base: same answer both ways.",
          "sol": "$x$ first: $\\frac{15}4y\\to15$. $y$ first: $\\int_1^3y\\,dy=4$, then $\\int_1^24x^3dx=15$."
        },
        {
          "d": 3,
          "q": "$\\displaystyle\\int_0^1\\!\\int_0^2 xe^{xy}\\,dy\\,dx$. Why is this order smart?",
          "hint": "An antiderivative of $xe^{xy}$ to $y$ is $e^{xy}$.",
          "sol": "Inner: $[e^{xy}]_0^2=e^{2x}-1$. Outer: $\\left[\\tfrac12e^{2x}-x\\right]_0^1=\\tfrac{e^2-3}2\\approx2.19$. Integrating to $x$ first would need integration by parts."
        },
        {
          "d": 3,
          "q": "Volume under $z=4-2x^2-\\tfrac12y^2$ over $-1\\le x\\le1$, $-2\\le y\\le2$ (2025 exam).",
          "hint": "Check $z\\ge0$ on the whole base; use symmetry if you like.",
          "sol": "Inner: $16-8x^2-\\tfrac83$. Outer: $\\int_{-1}^1(\\tfrac{40}3-8x^2)dx=\\tfrac{80}3-\\tfrac{16}3=\\tfrac{64}3$. Minimum $z$ is at $(\\pm1,\\pm2)$: $4-2-2=0$, so the volume is all above the plane."
        }
      ]
    },
    {
      "id": "areas",
      "ch": 3,
      "sec": "3.3",
      "title": "Describing the base (area descriptions)",
      "goal": 3,
      "week": 4,
      "src": "Reader §3.3, Examples 3-2 to 3-4",
      "explain": "\n<p>Non-rectangular bases need variable limits. Describing the base is the skill that decides most integration questions: one variable gets <b>constant</b> limits, the other runs between two <b>curves</b>.</p>\n<ul>\n<li><b>Vertical strips</b> (integrate $dy$ first): $x_l\\le x\\le x_u$ constant, $y_{bottom}(x)\\le y\\le y_{top}(x)$.</li>\n<li><b>Horizontal strips</b> (integrate $dx$ first): $y_l\\le y\\le y_u$ constant, $x_{left}(y)\\le x\\le x_{right}(y)$. Rewrite each curve as $x=\\dots$.</li>\n</ul>\n<p>When the bottom (or left) boundary changes halfway, split the area into two parts (Example 3-4).</p>\n<p>Method: sketch the curves, find all intersection points, shade the region, then draw one representative strip and read where it enters and leaves.</p>\n<p>Common mistake: $0\\le x\\le2,\\;0\\le y\\le4$ for the area under $y=x^2$ describes a rectangle, not the parabolic area.</p>\n",
      "formulas": [
        "0\\le x\\le2,\\;0\\le y\\le x^2\\quad\\Longleftrightarrow\\quad 0\\le y\\le4,\\;\\sqrt y\\le x\\le2"
      ],
      "example": {
        "q": "Describe the area between $y=x$ and $y=2x$ for $0\\le x\\le3$ in two ways. (Reader Example 3-4)",
        "sol": "<p>Vertical strips: $0\\le x\\le3$, $x\\le y\\le2x$.</p>\n<p>Horizontal strips: the lines are $x=y$ and $x=\\frac y2$, but the right boundary changes at $y=3$:</p>\n<p>$0\\le y\\le3:\\;\\frac y2\\le x\\le y$ and $3\\le y\\le6:\\;\\frac y2\\le x\\le3$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Describe the area bounded by $x=0$, $x=2$, $y=0$ and $y=x^2$ in two ways.",
          "hint": "Rewrite $y=x^2$ as $x=\\sqrt y$.",
          "sol": "$0\\le x\\le2,\\;0\\le y\\le x^2$ or $0\\le y\\le4,\\;\\sqrt y\\le x\\le2$."
        },
        {
          "d": 1,
          "q": "Draw the base of $\\displaystyle\\int_0^1\\!\\int_{1-x}^1f\\,dy\\,dx$ (Reader 4.3a) and describe it the other way.",
          "hint": "$y$ runs from the line $y=1-x$ up to $y=1$.",
          "sol": "Triangle with corners $(0,1)$, $(1,0)$, $(1,1)$. Other way: $0\\le y\\le1,\\;1-y\\le x\\le1$."
        },
        {
          "d": 2,
          "q": "Area bounded by $y=9$ and $y=x^2$ (Reader 4.4a).",
          "hint": "Intersections at $x=\\pm3$.",
          "sol": "$-3\\le x\\le3,\\;x^2\\le y\\le9$ or $0\\le y\\le9,\\;-\\sqrt y\\le x\\le\\sqrt y$."
        },
        {
          "d": 2,
          "q": "Area bounded by the $x$-axis, $y=\\sqrt x$ and $x=2$ (Reader 4.4c).",
          "hint": "$x=y^2$.",
          "sol": "$0\\le x\\le2,\\;0\\le y\\le\\sqrt x$ or $0\\le y\\le\\sqrt2,\\;y^2\\le x\\le2$."
        },
        {
          "d": 3,
          "q": "Area bounded by the $y$-axis, $y=\\frac12x$ and $y=\\frac1{x+1}$ (Reader 4.4b).",
          "hint": "Intersection: $\\frac x2=\\frac1{x+1}\\Rightarrow x=1$. The horizontal description needs two parts.",
          "sol": "$0\\le x\\le1,\\;\\frac x2\\le y\\le\\frac1{x+1}$. Or $0\\le y\\le\\frac12:\\;0\\le x\\le2y$ and $\\frac12\\le y\\le1:\\;0\\le x\\le\\frac1y-1$."
        },
        {
          "d": 3,
          "q": "Area between $y=x^2$ and $y=2x$, in two ways.",
          "hint": "They meet at $x=0$ and $x=2$.",
          "sol": "$0\\le x\\le2,\\;x^2\\le y\\le2x$ or $0\\le y\\le4,\\;\\frac y2\\le x\\le\\sqrt y$."
        }
      ]
    },
    {
      "id": "dblvar",
      "ch": 3,
      "sec": "3.4",
      "title": "Double integrals with variable limits",
      "goal": 3,
      "week": 5,
      "src": "Reader §3.4, Examples 3-5 to 3-7, Summary 3-1",
      "explain": "\n<p>With variable limits the order is no longer free: <b>the outer integral must have constant limits</b>, and a variable limit may only contain variables that are still to be integrated.</p>\n$$V=\\int_1^2\\!\\int_1^{x^2}yx^3\\,dy\\,dx=\\frac{225}{16}\\qquad\\text{but}\\qquad\\int_1^{x^2}\\!\\int_1^2yx^3\\,dx\\,dy=\\tfrac{15}{8}(x^4-1)\\;\\text{(not a number!)}$$\n<p>To change the order, redraw the base and describe it the other way (§3.3). Changing order is often the only way to solve an integral: $\\int e^{y^3}dy$ has no elementary antiderivative, but $\\int y^2e^{y^3}dy$ does.</p>\n<p>Watch roots of squares: substituting $x=y^2$ into $x^{3/2}$ gives $y^2|y|$, not $y^3$ (Example 3-7). For a base symmetric in $y$, integrate over $y\\ge0$ and double.</p>\n",
      "steps": [
        "Plot the base.",
        "Describe the base: $x_l\\le x\\le x_u$, $y_l\\le y\\le y_u$.",
        "Describe $z_l\\le z\\le z_u$ (optional for volumes, needed for centre of mass and inertia).",
        "Choose the order: outer limits constant, variable limits only in variables still to integrate.",
        "Integrate the inner integral, substitute, proceed.",
        "Repeat until all integrals are solved."
      ],
      "formulas": [
        "\\int_1^2\\!\\int_1^{x^2}yx^3\\,dy\\,dx=\\int_1^4\\!\\int_{\\sqrt y}^2yx^3\\,dx\\,dy"
      ],
      "example": {
        "q": "Volume bounded by $x=y^2$, $x=2$, $z=-1$, $z=1+\\sqrt x$. (Reader Example 3-7, 2018 resit)",
        "sol": "<p>Base: $0\\le x\\le2,\\;-\\sqrt x\\le y\\le\\sqrt x$ (easier than the reader's order). Height: $(1+\\sqrt x)-(-1)=2+\\sqrt x$.</p>\n<p>$V=\\int_0^2\\!\\int_{-\\sqrt x}^{\\sqrt x}(2+\\sqrt x)\\,dy\\,dx=\\int_0^2 2\\sqrt x(2+\\sqrt x)\\,dx=\\int_0^2(4\\sqrt x+2x)dx$</p>\n<p>$=\\left[\\tfrac83x^{3/2}+x^2\\right]_0^2=\\tfrac{16}3\\sqrt2+4\\approx11.54$. Same as the reader's $dy$-outer order, without the $|y|$ trap.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "$\\displaystyle\\int_1^2\\!\\int_1^{x^2}yx^3\\,dy\\,dx$ (Reader Example 3-5).",
          "hint": "Inner: $\\tfrac12x^3(x^4-1)$.",
          "sol": "$\\int_1^2\\left(\\tfrac12x^7-\\tfrac12x^3\\right)dx=\\left[\\tfrac1{16}x^8-\\tfrac18x^4\\right]_1^2=\\tfrac{225}{16}$."
        },
        {
          "d": 1,
          "q": "$\\displaystyle\\int_0^2\\!\\int_{x^2}^4xy\\,dy\\,dx$ (Reader 5.1b).",
          "hint": "Inner: $\\tfrac x2(16-x^4)$.",
          "sol": "$\\int_0^2(8x-\\tfrac12x^5)dx=16-\\tfrac{16}3=\\tfrac{32}3$."
        },
        {
          "d": 2,
          "q": "Volume under $z=xy$ over the area bounded by $y=\\sqrt x$, $y=0$, $x=4$. Do it in both orders.",
          "hint": "Other order: $0\\le y\\le2$, $y^2\\le x\\le4$.",
          "sol": "$\\int_0^4\\!\\int_0^{\\sqrt x}xy\\,dy\\,dx=\\int_0^4\\tfrac{x^2}2dx=\\tfrac{32}3$. $\\int_0^2\\!\\int_{y^2}^4xy\\,dx\\,dy=\\int_0^2\\tfrac y2(16-y^4)dy=\\tfrac{32}3$."
        },
        {
          "d": 2,
          "q": "Volume bounded by $z=0$, $x=0$, $x=2$, $y=0$, $y=2x$, $z=2+x+y$ in two orders (Reader 5.3).",
          "hint": "Other order: $0\\le y\\le4$, $\\frac y2\\le x\\le2$.",
          "sol": "$\\int_0^2\\!\\int_0^{2x}(2+x+y)dy\\,dx=\\int_0^2(4x+4x^2)dx=\\tfrac{56}3$. Same in the other order."
        },
        {
          "d": 3,
          "q": "$\\displaystyle\\int_0^1\\!\\int_y^1xe^{x^3}\\,dx\\,dy$ by changing the order (Reader 5.2a).",
          "hint": "Base: triangle $0\\le y\\le x\\le1$.",
          "sol": "$\\int_0^1\\!\\int_0^xxe^{x^3}dy\\,dx=\\int_0^1x^2e^{x^3}dx=\\left[\\tfrac13e^{x^3}\\right]_0^1=\\tfrac13(e-1)$."
        },
        {
          "d": 3,
          "q": "$\\displaystyle\\int_0^4\\!\\int_{\\sqrt x}^2e^{y^3}\\,dy\\,dx$ by changing the order (Reader 5.2b).",
          "hint": "Base: $0\\le y\\le2$, $0\\le x\\le y^2$.",
          "sol": "$\\int_0^2\\!\\int_0^{y^2}e^{y^3}dx\\,dy=\\int_0^2y^2e^{y^3}dy=\\tfrac13(e^8-1)$."
        },
        {
          "d": 3,
          "q": "Volume with base bounded by $y=0$, $y=1$, $y=x$, $y=\\sqrt{x-1}$ under $z=2x+xy$ (2024 exam).",
          "hint": "Horizontal strips: $y\\le x\\le y^2+1$.",
          "sol": "$\\int_0^1\\!\\int_y^{y^2+1}x(2+y)\\,dx\\,dy=\\int_0^1\\tfrac{2+y}2\\big((y^2+1)^2-y^2\\big)dy=\\tfrac{239}{120}\\approx1.99$."
        }
      ]
    },
    {
      "id": "triple",
      "ch": 3,
      "sec": "3.1, 3.4",
      "title": "Triple integrals and volume between surfaces",
      "goal": 3,
      "week": 5,
      "src": "Reader §3.1 eq. (3-3), §3.5 eq. (3-4), Example 3-7, exercise 4.5",
      "explain": "\n<p>A volume can also be written as a triple integral, with limits in $x$, $y$ and $z$:</p>\n$$V=\\int_{x_l}^{x_u}\\int_{y_l}^{y_u}\\int_{z_l}^{z_u}dz\\,dy\\,dx$$\n<p>The innermost $\\int_{z_l}^{z_u}dz=z_u-z_l$ is just the height, so it reduces to the double integral of (top − bottom). That is the natural way to handle a volume <b>between two surfaces</b>, like $z=-1$ and $z=1+\\sqrt x$.</p>\n<p>The triple form is <b>required</b> for centre of mass and moment of inertia, where the integrand ($z$, $x^2+y^2$, …) depends on $z$.</p>\n<p>Exams often ask \"give the integral, do not calculate\". Then full marks need: correct order, all limits (constant outside), correct integrand.</p>\n",
      "formulas": [
        "V=\\iiint dz\\,dy\\,dx=\\iint(z_u-z_l)\\,dy\\,dx"
      ],
      "example": {
        "q": "Give a double and a triple integral for the volume bounded by $x=0$, $x=2$, $y=0$, $y=4$, $z=0$, $z=2+x+y$ and compute it. (Reader exercise 4.5)",
        "sol": "<p>$V=\\int_0^2\\!\\int_0^4(2+x+y)\\,dy\\,dx=\\int_0^2\\!\\int_0^4\\!\\int_0^{2+x+y}dz\\,dy\\,dx$.</p>\n<p>Inner: $8+4x+8=16+4x$. Outer: $\\int_0^2(16+4x)dx=32+8=40$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Volume between $z=1+x$ (below) and $z=3-y$ (above) over $0\\le x\\le1$, $0\\le y\\le1$.",
          "hint": "Height $=2-x-y$.",
          "sol": "$\\int_0^1\\!\\int_0^1(2-x-y)\\,dy\\,dx=2-\\tfrac12-\\tfrac12=1$."
        },
        {
          "d": 2,
          "q": "Volume of the tetrahedron $x,y,z\\ge0$, $x+y+z\\le2$ as a triple integral.",
          "hint": "$z$ from 0 to $2-x-y$; base triangle $y\\le2-x$.",
          "sol": "$\\int_0^2\\!\\int_0^{2-x}\\!\\int_0^{2-x-y}dz\\,dy\\,dx=\\tfrac43$."
        },
        {
          "d": 2,
          "q": "Volume bounded by $x=y^2$, $x=4$, $z=0$, $z=x$, order $dz\\,dx\\,dy$.",
          "hint": "$-2\\le y\\le2$, $y^2\\le x\\le4$.",
          "sol": "$\\int_{-2}^2\\!\\int_{y^2}^4\\!\\int_0^xdz\\,dx\\,dy=\\int_{-2}^2\\tfrac{16-y^4}2dy=\\tfrac{128}5$."
        },
        {
          "d": 2,
          "q": "A volume has a parabolic cross-section $z=4-y^2$ ($z\\ge0$) and runs from $x=0$ to $x=3$. Volume?",
          "hint": "Area of the cross-section times length.",
          "sol": "$\\int_0^3\\!\\int_{-2}^2(4-y^2)\\,dy\\,dx=3\\cdot\\tfrac{32}3=32$."
        },
        {
          "d": 3,
          "q": "Volume in the first octant enclosed by $z=\\sqrt{a^2-x^2}$ and $z=\\sqrt{a^2-y^2}$ (2018 exam).",
          "hint": "Where $y\\le x$ the lower roof is $\\sqrt{a^2-x^2}$; use symmetry.",
          "sol": "$V=2\\int_0^a\\!\\int_0^x\\sqrt{a^2-x^2}\\,dy\\,dx=2\\int_0^ax\\sqrt{a^2-x^2}dx=\\tfrac23a^3$."
        }
      ]
    },
    {
      "id": "mass",
      "ch": 3,
      "sec": "3.5",
      "title": "Mass and centre of mass",
      "goal": 3,
      "week": 6,
      "src": "Reader §3.5, eq. (3-5) to (3-8), Example 3-8",
      "flag": "The reader's centre-of-mass formulas assume uniform density. For a position-dependent density weight the integrand with ρ and divide by the mass; this is standard but not written in the reader.",
      "explain": "\n<p><b>Mass</b>: $m=\\iiint\\rho(x,y,z)\\,dV$, or $m=\\rho V$ for uniform density.</p>\n<p><b>Centre of mass</b> (uniform density), each coordinate separately:</p>\n$$x_{CoM}=\\frac1V\\iiint x\\,dV,\\quad y_{CoM}=\\frac1V\\iiint y\\,dV,\\quad z_{CoM}=\\frac1V\\iiint z\\,dV$$\n<p>For a flat area: $x_{CoM}=\\frac1A\\iint x\\,dA$, $y_{CoM}=\\frac1A\\iint y\\,dA$.</p>\n<p>Useful inner results: $\\int_{z_l}^{z_u}z\\,dz=\\tfrac12(z_u^2-z_l^2)$ and for an area $\\int_{y_b}^{y_t}y\\,dy=\\tfrac12(y_t^2-y_b^2)$.</p>\n<p><b>Use symmetry first.</b> A shape symmetric about a plane has its centre of mass on that plane: no integral needed, just argue it (2024 rock question: $x$ and $y$ by symmetry, only $z$ by integration).</p>\n<p>Variable density $\\rho(x,y,z)$: $x_{CoM}=\\frac1m\\iiint x\\rho\\,dV$.</p>\n",
      "formulas": [
        "m=\\iiint\\rho\\,dx\\,dy\\,dz",
        "x_{CoM}=\\frac1V\\iiint x\\,dx\\,dy\\,dz"
      ],
      "example": {
        "q": "$V=\\int_0^1\\!\\int_0^{\\sqrt x}\\!\\int_0^{xy}dz\\,dy\\,dx$. Find $x_{CoM}$ and $y_{CoM}$. (Reader Example 3-8)",
        "sol": "<p>$V=\\int_0^1\\!\\int_0^{\\sqrt x}xy\\,dy\\,dx=\\int_0^1\\tfrac12x^2dx=\\tfrac16$.</p>\n<p>$x_{CoM}=6\\int_0^1\\!\\int_0^{\\sqrt x}x^2y\\,dy\\,dx=6\\int_0^1\\tfrac12x^3dx=\\tfrac34$.</p>\n<p>$y_{CoM}=6\\int_0^1\\!\\int_0^{\\sqrt x}xy^2\\,dy\\,dx=6\\int_0^1\\tfrac13x^{5/2}dx=6\\cdot\\tfrac13\\cdot\\tfrac27=\\tfrac47$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Mass of the solid under $z=1+xy^2$ over $0\\le x\\le2$, $0\\le y\\le4$ with $\\rho=1300$ kg/m³ (Reader 6.1).",
          "hint": "$m=\\rho\\iint(1+xy^2)\\,dy\\,dx$.",
          "sol": "$\\iint=\\int_0^2(4+\\tfrac{64}3x)dx=8+\\tfrac{128}3=\\tfrac{152}3$. $m=\\tfrac{197600}3\\approx65\\,867$ kg. (The reader prints ≈ 6586.7 kg, a decimal slip.)"
        },
        {
          "d": 2,
          "q": "Centroid of the area under $y=4-x^2$ in the first quadrant.",
          "hint": "$A=\\tfrac{16}3$; for $y$ use $\\tfrac12(4-x^2)^2$.",
          "sol": "$x_{CoM}=\\frac{\\int_0^2x(4-x^2)dx}{16/3}=\\frac{4}{16/3}=\\tfrac34$. $y_{CoM}=\\frac{\\int_0^2\\frac12(4-x^2)^2dx}{16/3}=\\frac{128/15}{16/3}=\\tfrac85$."
        },
        {
          "d": 2,
          "q": "Centre of mass of the solid bounded by $x=y^2$, $y=x^2$, $z=0$, $z=1$ (Reader 6.2).",
          "hint": "Base $0\\le x\\le1$, $x^2\\le y\\le\\sqrt x$; $A=\\tfrac13$.",
          "sol": "$x_{CoM}=y_{CoM}=\\tfrac9{20}$ (symmetric in $y=x$), $z_{CoM}=\\tfrac12$."
        },
        {
          "d": 2,
          "q": "$y$-coordinate of the centroid of the area bounded by $y=-2x+2$, $y=-x^2+5$ and the $y$-axis, $x>0$ (2018 exam).",
          "hint": "$0\\le x\\le3$; $A=9$.",
          "sol": "$y_{CoM}=\\frac19\\int_0^3\\tfrac12\\big((5-x^2)^2-(2-2x)^2\\big)dx=\\tfrac65$."
        },
        {
          "d": 3,
          "q": "A wedge: side view $0\\le z\\le20-\\frac x5$ for $0\\le x\\le50$ mm, thickness 10 mm. Find $z_{CoM}$.",
          "hint": "$V=10\\int_0^{50}(20-\\frac x5)dx$; numerator $10\\int\\tfrac12(20-\\frac x5)^2dx$.",
          "sol": "$V=7500$ mm³. Numerator $\\tfrac{175000}3$. $z_{CoM}=\\tfrac{70}9\\approx7.78$ mm."
        },
        {
          "d": 3,
          "q": "Plate $0\\le x\\le1$, $0\\le y\\le2$, density $\\rho=1+x$ (thickness 1). Mass and $x_{CoM}$.",
          "hint": "Weight by $\\rho$ and divide by $m$.",
          "sol": "$m=2\\int_0^1(1+x)dx=3$. $x_{CoM}=\\frac{2\\int_0^1x(1+x)dx}{3}=\\frac{5/3}{3}=\\tfrac59$ (shifted right of $\\tfrac12$ towards the heavy side)."
        }
      ]
    },
    {
      "id": "inertia",
      "ch": 3,
      "sec": "3.5",
      "title": "Mass moment of inertia",
      "goal": 3,
      "week": 6,
      "src": "Reader §3.5, eq. (3-9), Example 3-9, exercises 6.3, 6.4",
      "explain": "\n<p>The moment of inertia $J$ [kg·m²] is a material and geometry property: it gives the torque needed for an angular acceleration, $T=J\\alpha$. It uses the squared distance $r^2$ to the rotation axis:</p>\n$$J=\\int r^2\\,dm=\\iiint\\rho\\,r^2\\,dx\\,dy\\,dz,\\qquad J_x:\\;r^2=y^2+z^2,\\quad J_y:\\;r^2=x^2+z^2,\\quad J_z:\\;r^2=x^2+y^2$$\n<p>Uniform density: $\\rho$ goes in front of the integral. Variable density $\\rho(x)$ stays inside (2022 exam).</p>\n<p>Do not confuse it with the <b>second moment of area</b> $I$ [m⁴], which is purely geometric and used for bending stress.</p>\n<p>For a thin plate of thickness $t$ about the $z$-axis the $z$-integral just gives $t$: $J_z=\\rho t\\iint(x^2+y^2)\\,dy\\,dx$.</p>\n<p>Often asked last: express $J$ in the mass, e.g. a centred plate $J_z=\\frac{m}{12}(a^2+b^2)$.</p>\n",
      "formulas": [
        "J_z=\\iiint\\rho\\,(x^2+y^2)\\,dx\\,dy\\,dz"
      ],
      "example": {
        "q": "$J_z$ of the object $V=\\int_0^1\\!\\int_0^{\\sqrt x}\\!\\int_0^{xy}dz\\,dy\\,dx$. (Reader Example 3-9)",
        "sol": "<p>$\\int_0^{xy}(x^2+y^2)dz=x^3y+xy^3$.</p>\n<p>$\\int_0^{\\sqrt x}(x^3y+xy^3)dy=\\tfrac12x^4+\\tfrac14x^3$.</p>\n<p>$J_z=\\rho\\int_0^1(\\tfrac12x^4+\\tfrac14x^3)dx=\\rho\\left(\\tfrac1{10}+\\tfrac1{16}\\right)=\\tfrac{13}{80}\\rho$.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "Cube $0\\le x,y,z\\le a$ with density $\\rho$: $J_z$ (Reader 6.4).",
          "hint": "$\\int_0^a\\!\\int_0^a\\!\\int_0^a(x^2+y^2)dz\\,dy\\,dx$.",
          "sol": "$J_z=\\rho\\left(\\tfrac{a^5}3+\\tfrac{a^5}3\\right)=\\tfrac23\\rho a^5$."
        },
        {
          "d": 1,
          "q": "Plate $0\\le x\\le1$, $0\\le y\\le x$, thickness $t$: $J_z$.",
          "hint": "Inner: $x^3+\\tfrac13x^3$.",
          "sol": "$J_z=\\rho t\\int_0^1\\tfrac43x^3dx=\\tfrac13\\rho t$."
        },
        {
          "d": 2,
          "q": "Rectangular plate $0\\le x\\le a$, $0\\le y\\le b$ (corner at the origin), thickness $t$. $J_z$ in terms of $m$.",
          "hint": "$m=\\rho tab$.",
          "sol": "$J_z=\\rho t\\left(\\tfrac{a^3b}3+\\tfrac{ab^3}3\\right)=\\tfrac m3(a^2+b^2)$."
        },
        {
          "d": 2,
          "q": "Centred plate $-\\frac b2\\le x\\le\\frac b2$, $-\\frac a2\\le y\\le\\frac a2$, thickness $t$: $J_z$ in $m,a,b$ (2018 exam).",
          "hint": "Same as above but symmetric limits.",
          "sol": "$J_z=\\rho t\\,\\tfrac{ab}{12}(a^2+b^2)=\\tfrac m{12}(a^2+b^2)$. Four times smaller than about a corner."
        },
        {
          "d": 3,
          "q": "Triangle with corners $(-a,-a)$, $(a,-a)$, $(a,a)$, thickness $d$: $J_z$ (Reader 6.3).",
          "hint": "$-a\\le x\\le a$, $-a\\le y\\le x$.",
          "sol": "$J_z=\\rho\\int_{-a}^a\\!\\int_{-a}^x\\!\\int_0^d(x^2+y^2)dz\\,dy\\,dx=\\tfrac43\\rho a^4d$."
        },
        {
          "d": 3,
          "q": "Block $0\\le x\\le2$, $0\\le y\\le1$, $0\\le z\\le1$: $J_x$.",
          "hint": "$r^2=y^2+z^2$.",
          "sol": "$J_x=\\rho\\cdot2\\cdot(\\tfrac13+\\tfrac13)=\\tfrac43\\rho$."
        }
      ]
    },
    {
      "id": "revolve",
      "ch": 3,
      "sec": "3.6",
      "title": "Volumes of revolution",
      "goal": 3,
      "week": 6,
      "src": "Reader §3.6, Examples 3-10 to 3-12, Summary 3-2; washers from exercises 6.6b, 6.8 and exams",
      "flag": "Reader exercise 6.7a prints $2\\pi HR^2$ for the cylinder; the correct result is $\\pi HR^2$.",
      "explain": "\n<p>Revolve a curve around an axis and slice the solid into thin discs. Each disc has volume $\\pi r^2\\,dx$:</p>\n$$V_x=\\pi\\int_{x_l}^{x_u}f(x)^2\\,dx\\qquad V_y=\\pi\\int_{y_l}^{y_u}f_{inv}(y)^2\\,dy$$\n<p>About the $y$-axis you need the curve as $x=f_{inv}(y)$ and limits in $y$ (Example 3-11: $y=x^3$, $0\\le x\\le2$ becomes $x=y^{1/3}$, $0\\le y\\le8$).</p>\n<p><b>Area between two curves</b> (washer): subtract the inner disc, $V=\\pi\\int\\big(r_{out}^2-r_{in}^2\\big)$. Never square the difference: $(r_{out}-r_{in})^2$ is wrong.</p>\n<p>If the boundary changes along the axis (e.g. a line $x=1$ for some $y$, a curve for others), split the integral, exactly like the area descriptions of §3.3.</p>\n<p>Mass of a revolved object: $m=\\rho V$; watch the units (mm³ and g/mm³).</p>\n",
      "steps": [
        "Determine the axis of rotation and integration limits.",
        "About $x$: write $y=f(x)$. About $y$: write $x=f_{inv}(y)$.",
        "Solve the volume integral (subtract inner radius squared for a washer)."
      ],
      "formulas": [
        "V_x=\\pi\\int f(x)^2dx,\\qquad V_y=\\pi\\int f_{inv}(y)^2dy",
        "V=\\pi\\int\\left(r_{out}^2-r_{in}^2\\right)"
      ],
      "example": {
        "q": "A sphere $D=12$ mm is milled to a width of 8 mm. Volume of the removed part? (Reader Example 3-12, 2018 exam)",
        "sol": "<p>Cross-section: $x^2+y^2=36$, so $y=\\sqrt{36-x^2}$, revolved about the $x$-axis for $-4\\le x\\le4$.</p>\n<p>$V=\\pi\\int_{-4}^4(36-x^2)dx=2\\pi\\left[36x-\\tfrac13x^3\\right]_0^4=2\\pi\\left(144-\\tfrac{64}3\\right)=\\tfrac{736}3\\pi\\approx770.7$ mm³.</p>"
      },
      "practice": [
        {
          "d": 1,
          "q": "$y=4x$, $0\\le x\\le2$, about the $x$-axis (Reader 6.5a).",
          "hint": "A cone.",
          "sol": "$\\pi\\int_0^216x^2dx=\\tfrac{128}3\\pi$."
        },
        {
          "d": 1,
          "q": "$y=\\sqrt x$, $2\\le x\\le4$, about the $x$-axis (Reader 6.5b).",
          "hint": "$f^2=x$.",
          "sol": "$\\pi\\int_2^4x\\,dx=6\\pi$."
        },
        {
          "d": 2,
          "q": "$y=x^3$, $0\\le x\\le2$, about the $y$-axis (Reader Example 3-11).",
          "hint": "$x=y^{1/3}$, $0\\le y\\le8$.",
          "sol": "$\\pi\\int_0^8y^{2/3}dy=\\pi\\tfrac35\\cdot8^{5/3}=\\tfrac{96}5\\pi$."
        },
        {
          "d": 2,
          "q": "Area under $f=2+x^2$, $0\\le x\\le2$: volume about (a) the $x$-axis, (b) the $y$-axis (Reader 6.6).",
          "hint": "(b) For $0\\le y\\le2$ a full disc of radius 2; for $2\\le y\\le6$ a washer.",
          "sol": "(a) $\\pi\\int_0^2(2+x^2)^2dx=\\tfrac{376}{15}\\pi$. (b) $\\pi\\cdot4\\cdot2+\\pi\\int_2^6\\big(4-(y-2)\\big)dy=8\\pi+8\\pi=16\\pi$."
        },
        {
          "d": 2,
          "q": "Derive $V_{cone}=\\tfrac13\\pi HR^2$ by revolution (Reader 6.7b).",
          "hint": "The slanted line is $y=\\frac RHx$.",
          "sol": "$\\pi\\int_0^H\\frac{R^2}{H^2}x^2dx=\\frac{\\pi R^2}{H^2}\\cdot\\frac{H^3}3=\\tfrac13\\pi HR^2$."
        },
        {
          "d": 3,
          "q": "Area between $y=\\sqrt x$ and $y=\\frac x2$: volume about the $x$-axis and about the $y$-axis.",
          "hint": "They meet at $x=0$ and $x=4$. About $y$: $x$ from $y^2$ to $2y$.",
          "sol": "$V_x=\\pi\\int_0^4\\left(x-\\frac{x^2}4\\right)dx=\\tfrac83\\pi$. $V_y=\\pi\\int_0^2(4y^2-y^4)dy=\\tfrac{64}{15}\\pi$."
        },
        {
          "d": 3,
          "q": "Area bounded by $y=x^2$, $x=1$, $y=2$, $y=4$, about the $y$-axis (Reader 6.8).",
          "hint": "For $2\\le y\\le4$: $x$ runs from 1 to $\\sqrt y$.",
          "sol": "$\\pi\\int_2^4(y-1)\\,dy=6\\pi-2\\pi=4\\pi$. A donut-like shape with a hole of radius 1."
        },
        {
          "d": 3,
          "q": "Area bounded by $y=\\ln x$, $y=0$ and $x=e$, about the $y$-axis.",
          "hint": "$0\\le y\\le1$, $x$ from $e^y$ to $e$.",
          "sol": "$\\pi\\int_0^1(e^2-e^{2y})dy=\\pi\\left(e^2-\\tfrac{e^2-1}2\\right)=\\tfrac\\pi2(e^2+1)\\approx13.18$."
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "e17-1",
      "exam": "e17",
      "num": "1",
      "pts": 12,
      "topics": [
        "totaldiff"
      ],
      "q": "$V=w\\cdot h\\cdot l$. Maximum error 1 mm in each of $w=500$, $h=800$, $l=200$ mm. Maximum relative error of $V$.",
      "sol": "Product of powers: $\\frac{e_V}{V}=\\frac1{500}+\\frac1{800}+\\frac1{200}=0.2\\%+0.125\\%+0.5\\%=0.825\\%$.",
      "note": null
    },
    {
      "id": "e17-2",
      "exam": "e17",
      "num": "2",
      "pts": 20,
      "topics": [
        "revolve"
      ],
      "q": "Sphere $D=12$ mm milled to 8 mm width. Volume of the removed part.",
      "sol": "$V=\\pi\\int_{-4}^4(36-x^2)dx=\\tfrac{736}3\\pi\\approx770.7$ mm³ (Reader Example 3-12).",
      "note": null
    },
    {
      "id": "e17-3",
      "exam": "e17",
      "num": "3",
      "pts": 20,
      "topics": [
        "mass",
        "areas",
        "std2d"
      ],
      "q": "2D figure bounded by $y=-2x+2$, $y=-x^2+5$ and the $y$-axis ($x>0$); intersections $(-1,4)$, $(3,-4)$. $y$-coordinate of the centre of gravity.",
      "sol": "Base $0\\le x\\le3$, $-2x+2\\le y\\le5-x^2$. $A=\\int_0^3(-x^2+2x+3)dx=9$. $y_{CoM}=\\frac19\\int_0^3\\tfrac12\\big((5-x^2)^2-(2-2x)^2\\big)dx=\\frac{10.8}{9}=\\tfrac65$.",
      "note": null
    },
    {
      "id": "e17-4a",
      "exam": "e17",
      "num": "4a",
      "pts": 8,
      "topics": [
        "std3d"
      ],
      "q": "$z=\\sqrt{16-\\frac{x^2}4-(y-4)^2}$. What object? Form, domains, centre of mass, symmetry.",
      "sol": "$\\frac{x^2}{64}+\\frac{(y-4)^2}{16}+\\frac{z^2}{16}=1$, $z\\ge0$: upper half ellipsoid, centre $(0,4,0)$, radii 8, 4, 4. $-8\\le x\\le8$, $0\\le y\\le8$, $0\\le z\\le4$. Symmetric in the planes $x=0$ and $y=4$, so $x_{CoM}=0$, $y_{CoM}=4$ (for a solid half ellipsoid $z_{CoM}=\\tfrac38\\cdot4=1.5$).",
      "note": null
    },
    {
      "id": "e17-4b",
      "exam": "e17",
      "num": "4b",
      "pts": 6,
      "topics": [
        "contour"
      ],
      "q": "Same function: contour plot for $z=\\sqrt7$.",
      "sol": "$\\frac{x^2}4+(y-4)^2=9\\Rightarrow\\frac{x^2}{36}+\\frac{(y-4)^2}{9}=1$: ellipse centre $(0,4)$, radii 6 and 3.",
      "note": null
    },
    {
      "id": "e17-4c",
      "exam": "e17",
      "num": "4c",
      "pts": 6,
      "topics": [
        "tangent"
      ],
      "q": "Same function: tangent plane at $(0,4,4)$.",
      "sol": "$z_x=-\\frac{x}{4z}=0$, $z_y=-\\frac{y-4}{z}=0$ at the top: $p=4$.",
      "note": null
    },
    {
      "id": "e17-5a",
      "exam": "e17",
      "num": "5a",
      "pts": 10,
      "topics": [
        "sketch"
      ],
      "q": "Sketch $z=4-2x-xy-y$ in the first octant.",
      "sol": "$y=0$: $z=4-2x$; $x=0$: $z=4-y$; $z=0$: $y=\\frac{4-2x}{x+1}$ (through $(0,4)$ and $(2,0)$).",
      "note": null
    },
    {
      "id": "e17-5b",
      "exam": "e17",
      "num": "5b",
      "pts": 8,
      "topics": [
        "gradient"
      ],
      "q": "Gradient of $z=4-2x-xy-y$ at $(1,1,0)$.",
      "sol": "$\\nabla z=(-2-y,\\,-x-1)=(-3,-2)$.",
      "note": null
    },
    {
      "id": "e18r-1",
      "exam": "e18r",
      "num": "1",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$z=2y-x^2$, $P=(-1,1)$, $Q=(-1.10,0.95)$. (a) Total differential at $P$. (b) Exact increase $P\\to Q$. (c) Estimated increase.",
      "sol": "(a) $dz=-2x\\,dx+2\\,dy=2\\,dx+2\\,dy$. (b) $z(P)=1$, $z(Q)=1.9-1.21=0.69$: $-0.31$. (c) $2(-0.1)+2(-0.05)=-0.30$.",
      "note": null
    },
    {
      "id": "e18r-2ab",
      "exam": "e18r",
      "num": "2ab",
      "pts": 13,
      "topics": [
        "sketch",
        "contour"
      ],
      "q": "$z=5-(y+1)(x+1)$. (a) Sketch in the first octant. (b) Contour plot for $z=0$ and $z=2$.",
      "sol": "(a) See Reader Example 1-5. (b) $y=\\frac{5-z}{x+1}-1$: $z=0$: $y=\\frac5{x+1}-1$; $z=2$: $y=\\frac3{x+1}-1$. Asymptotes $x=-1$, $y=-1$.",
      "note": null
    },
    {
      "id": "e18r-2c-f",
      "exam": "e18r",
      "num": "2c-f",
      "pts": 12,
      "topics": [
        "gradient"
      ],
      "q": "Same function, $A=(1,1.5,0)$, $B=(-2,-4,2)$. Gradient, interpretation of direction and magnitude, values at $A$ and $B$ drawn in the contour plot.",
      "sol": "$\\nabla z=(-(y+1),-(x+1))$. Direction: steepest ascent, perpendicular to the contour. Magnitude: the slope in that direction. $A$: $(-2.5,-2)$; $B$: $(3,1)$.",
      "note": null
    },
    {
      "id": "e18r-3",
      "exam": "e18r",
      "num": "3",
      "pts": 25,
      "topics": [
        "dblvar",
        "triple",
        "mass"
      ],
      "q": "Bounded by $x=y^2$, $x=2$, $z=-1$, $z=1+\\sqrt x$. (a) Sketch the base. (b) Volume integral. (c) Integral for $z_{CoM}$. (d) Compute the volume.",
      "sol": "Base $0\\le x\\le2$, $-\\sqrt x\\le y\\le\\sqrt x$. $V=\\int_0^2\\!\\int_{-\\sqrt x}^{\\sqrt x}\\!\\int_{-1}^{1+\\sqrt x}dz\\,dy\\,dx=\\tfrac{16}3\\sqrt2+4\\approx11.54$. $z_{CoM}=\\frac1V\\int_0^2\\!\\int_{-\\sqrt x}^{\\sqrt x}\\!\\int_{-1}^{1+\\sqrt x}z\\,dz\\,dy\\,dx$ ($\\approx0.54$).",
      "note": null
    },
    {
      "id": "e18r-4",
      "exam": "e18r",
      "num": "4",
      "pts": 25,
      "topics": [
        "std3d",
        "contour",
        "dblvar"
      ],
      "q": "$z=\\sqrt{16-\\frac{x^2}4-(y-4)^2}$. (a) Object. (b) Contours $z=0,\\sqrt7,-4$. (c) Volume integral. (d) Simplified with symmetry.",
      "sol": "(a) Upper half ellipsoid, see Jan 2018. (b) $z=0$: $\\frac{x^2}{64}+\\frac{(y-4)^2}{16}=1$; $z=\\sqrt7$: radii 6, 3; $z=-4$: none (only $z\\ge0$). (c) $\\int_{-8}^8\\!\\int_{4-\\sqrt{16-x^2/4}}^{4+\\sqrt{16-x^2/4}}\\sqrt{16-\\tfrac{x^2}4-(y-4)^2}\\,dy\\,dx$. (d) Shift $y'=y-4$ and use 4 quadrants: $4\\int_0^8\\!\\int_0^{\\sqrt{16-x^2/4}}\\sqrt{16-\\tfrac{x^2}4-y'^2}\\,dy'\\,dx=\\tfrac{256}3\\pi$.",
      "note": null
    },
    {
      "id": "e18-1",
      "exam": "e18",
      "num": "1",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$U=(30\\pm0.05)$ V, $R=(2.5\\pm0.03)\\,\\Omega$. Maximum relative error in $I$.",
      "sol": "$1.37\\%$ (Reader Example 2-5).",
      "note": null
    },
    {
      "id": "e18-2",
      "exam": "e18",
      "num": "2",
      "pts": 15,
      "topics": [
        "contour",
        "gradient",
        "tangent"
      ],
      "q": "$u=U\\left(\\frac{2y}{x}-\\frac{y^2}{x^2}\\right)$, $U=2$. (a) Contour $u=0$. (b) Gradient at $(1,1,2)$. (c) Meaning of its direction. (d) Tangent plane at $(1,1,2)$.",
      "sol": "(a) $\\frac yx(2-\\frac yx)=0\\Rightarrow y=2x$ (with $y>0$). (b) $u_x=2\\left(-\\frac{2y}{x^2}+\\frac{2y^2}{x^3}\\right)=0$, $u_y=2\\left(\\frac2x-\\frac{2y}{x^2}\\right)=0$: $\\nabla u=(0,0)$. (c) Normally steepest ascent; here zero, so the point is on a ridge. (d) $u=2$.",
      "note": null
    },
    {
      "id": "e18-3",
      "exam": "e18",
      "num": "3",
      "pts": 15,
      "topics": [
        "std3d",
        "contour"
      ],
      "q": "$z=3-\\sqrt{4-(x-2)^2-(y-1)^2}$. (a) Surface type. (b) Contour plot with levels.",
      "sol": "(a) Lower half sphere, centre $(2,1,3)$, $R=2$, $1\\le z\\le3$. (b) $(x-2)^2+(y-1)^2=4-(z-3)^2$: $z=1$: the point $(2,1)$; $z=2$: radius $\\sqrt3$; $z=3$: radius 2.",
      "note": null
    },
    {
      "id": "e18-4",
      "exam": "e18",
      "num": "4",
      "pts": 15,
      "topics": [
        "triple",
        "sketch"
      ],
      "q": "First octant volume enclosed by $z=\\sqrt{a^2-x^2}$ and $z=\\sqrt{a^2-y^2}$. (a) Sketch. (b) Integral. (c) Volume.",
      "sol": "Two quarter cylinders. For $y\\le x$ the lower roof is $\\sqrt{a^2-x^2}$: $V=2\\int_0^a\\!\\int_0^x\\sqrt{a^2-x^2}\\,dy\\,dx=\\tfrac23a^3$.",
      "note": null
    },
    {
      "id": "e18-5",
      "exam": "e18",
      "num": "5",
      "pts": 15,
      "topics": [
        "revolve"
      ],
      "q": "$f(x)=\\frac12e^{x^2}$, $0\\le x\\le1$. (a) Sketch. (b) Volume of revolution about the $y$-axis.",
      "sol": "Reader method: $x=\\sqrt{\\ln(2y)}$, $\\tfrac12\\le y\\le\\tfrac e2$. $V=\\pi\\int_{1/2}^{e/2}\\ln(2y)dy=\\tfrac\\pi2[u\\ln u-u]_1^e=\\tfrac\\pi2$. (If the area under the curve is meant: $\\pi\\frac e2-\\frac\\pi2=\\frac\\pi2(e-1)$.)",
      "note": "The question is ambiguous about which area is revolved; both readings are given."
    },
    {
      "id": "e18-6",
      "exam": "e18",
      "num": "6",
      "pts": 15,
      "topics": [
        "inertia"
      ],
      "q": "Thin plate, thickness $t$, length $b$ ($x$), width $a$ ($y$), origin in the centre. (a) Integral for $I_{zz}$. (b) Compute. (c) In $m,a,b$.",
      "sol": "$I_{zz}=\\rho\\int_{-b/2}^{b/2}\\!\\int_{-a/2}^{a/2}\\!\\int_{-t/2}^{t/2}(x^2+y^2)dz\\,dy\\,dx=\\rho t\\frac{ab(a^2+b^2)}{12}=\\frac m{12}(a^2+b^2)$.",
      "note": null
    },
    {
      "id": "e19-1",
      "exam": "e19",
      "num": "1",
      "pts": 20,
      "topics": [
        "revolve"
      ],
      "q": "Plane hull: cross-section $y=2$ for $0\\le x\\le20$, then $y=\\sqrt{4-(x-20)^2}$ for $20\\le x\\le22$, revolved about the $x$-axis. (a) Integrals. (b) Volume.",
      "sol": "$V=\\pi\\int_0^{20}2^2dx+\\pi\\int_{20}^{22}\\big(4-(x-20)^2\\big)dx=80\\pi+\\tfrac{16}3\\pi=\\tfrac{256}3\\pi\\approx268$.",
      "note": null
    },
    {
      "id": "e19-2",
      "exam": "e19",
      "num": "2",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$w=\\frac{FL^3}{3EI}$, $w=10$ cm, $L=1\\pm0.1$ m, $I=0.04\\pm0.002$ m⁴, $E=100$ MPa. Maximum relative error in $F$.",
      "sol": "$F=\\frac{3EIw}{L^3}$: $\\frac{e_F}F=3\\cdot\\frac{0.1}1+\\frac{0.002}{0.04}=35\\%$.",
      "note": null
    },
    {
      "id": "e19-3",
      "exam": "e19",
      "num": "3",
      "pts": 25,
      "topics": [
        "areas",
        "dblvar",
        "mass"
      ],
      "q": "First octant, bounded by $y=x$, $y=1$, $z=xy+y^2$. (a) Sketch. (b) Integral. (c) Volume. (d) Show $y_{CoM}=\\frac8{10}$.",
      "sol": "Base $0\\le y\\le1$, $0\\le x\\le y$. $V=\\int_0^1\\!\\int_0^y(xy+y^2)dx\\,dy=\\int_0^1\\tfrac32y^3dy=\\tfrac38$. $\\iint y(xy+y^2)=\\int_0^1\\tfrac32y^4dy=\\tfrac3{10}$; $y_{CoM}=\\frac{3/10}{3/8}=\\frac8{10}$.",
      "note": null
    },
    {
      "id": "e19-4",
      "exam": "e19",
      "num": "4",
      "pts": 10,
      "topics": [
        "extrema"
      ],
      "q": "Where does $f=x^4-4xy^3+6y^2-2$ have horizontal tangent planes?",
      "sol": "$x=y$ and $y(1-xy)=0$: $(0,0,-2)$, $(1,1,1)$, $(-1,-1,1)$.",
      "note": null
    },
    {
      "id": "e19-5",
      "exam": "e19",
      "num": "5",
      "pts": 20,
      "topics": [
        "contour",
        "gradient",
        "tangent"
      ],
      "q": "$T=\\frac{1000}{1+x^2+5y^2}$. (a) Contour lines ($x>0$). (b) Gradient at $(2,1,100)$, drawn. (c) Tangent plane there.",
      "sol": "(a) $x^2+5y^2=\\frac{1000}T-1$; e.g. $T=100$: $\\frac{x^2}9+\\frac{y^2}{9/5}=1$; $T=200$: $x^2+5y^2=4$; $T=500$: $x^2+5y^2=1$. (b) $T_x=-\\frac{2000x}{D^2}=-40$, $T_y=-\\frac{10000y}{D^2}=-100$ ($D=10$): $\\nabla T=(-40,-100)$. (c) $T=100-40(x-2)-100(y-1)=280-40x-100y$.",
      "note": "The exam text lost the temperature levels in printing; any sensible levels (such as 100, 200, 500) are fine."
    },
    {
      "id": "e22-1",
      "exam": "e22",
      "num": "1",
      "pts": 15,
      "topics": [
        "tangent",
        "gradient"
      ],
      "q": "$z=\\sqrt{(x-2)^2+4xy^2}$. (a) Show $(3,2,7)$ is on it. (b) Tangent plane there. (c) Gradient at $(3,2,7)$ and $(0,0,2)$; where does $z$ change most?",
      "sol": "(a) $\\sqrt{1+48}=7$. (b) $z_x=\\frac{2(x-2)+4y^2}{2z}=\\frac97$, $z_y=\\frac{8xy}{2z}=\\frac{24}7$: $p=\\frac97x+\\frac{24}7y-\\frac{26}7$. (c) $(\\frac97,\\frac{24}7)$, $|\\cdot|\\approx3.66$; at $(0,0)$: $(-1,0)$, $|\\cdot|=1$. Biggest change at $(3,2,7)$.",
      "note": null
    },
    {
      "id": "e22-2",
      "exam": "e22",
      "num": "2",
      "pts": 20,
      "topics": [
        "areas",
        "dblvar"
      ],
      "q": "First octant, $y=2x^2$, $x=1$, $z=\\cos(x^3)$. (a) Base. (b) Integrals in both orders. (c) Volume.",
      "sol": "$\\int_0^1\\!\\int_0^{2x^2}\\cos(x^3)dy\\,dx=\\int_0^2\\!\\int_{\\sqrt{y/2}}^1\\cos(x^3)dx\\,dy$. Only the first is solvable: $\\int_0^12x^2\\cos(x^3)dx=\\tfrac23\\sin1\\approx0.561$.",
      "note": null
    },
    {
      "id": "e22-3",
      "exam": "e22",
      "num": "3",
      "pts": 10,
      "topics": [
        "partial"
      ],
      "q": "Show $f=\\sin^2(4x-10y+6z)$ solves $f_x+f_y+f_z=0$.",
      "sol": "$f_x+f_y+f_z=(8-20+12)\\sin u\\cos u=0$.",
      "note": null
    },
    {
      "id": "e22-4",
      "exam": "e22",
      "num": "4",
      "pts": 15,
      "topics": [
        "inertia"
      ],
      "q": "Triangle $x=1$, $y=0$, $y=3-x$, thickness 1 m, $\\rho=600x$ kg/m³. $J_z$.",
      "sol": "$J_z=\\int_1^3\\!\\int_0^{3-x}600x(x^2+y^2)\\,dy\\,dx=8080$ kg·m².",
      "note": null
    },
    {
      "id": "e22-5",
      "exam": "e22",
      "num": "5",
      "pts": 15,
      "topics": [
        "revolve"
      ],
      "q": "Area bounded by the $y$-axis, $f=x^2+1$, $g=3-x^2$. (a) Volume about the $x$-axis. (b) Integral about the $y$-axis.",
      "sol": "Meet at $x=1$. (a) $\\pi\\int_0^1\\big((3-x^2)^2-(x^2+1)^2\\big)dx=\\pi\\int_0^1(8-8x^2)dx=\\tfrac{16}3\\pi$. (b) $\\pi\\int_1^2(y-1)dy+\\pi\\int_2^3(3-y)dy$ ($=\\pi$).",
      "note": null
    },
    {
      "id": "e22-6",
      "exam": "e22",
      "num": "6",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$x=L\\cos\\theta+L\\cos(\\theta+\\varphi)$, $\\theta=-\\frac\\pi3$, $\\varphi=\\frac\\pi2$, $L=\\frac12$ m, encoders $\\pm5$ mrad. (a) Maximum relative error in $x$. (b) Which encoder to replace?",
      "sol": "$x=\\tfrac14+\\tfrac{\\sqrt3}4\\approx0.683$. $x_\\theta=-L\\sin\\theta-L\\sin(\\theta+\\varphi)\\approx0.183$, $x_\\varphi=-L\\sin(\\theta+\\varphi)=-0.25$. $e_x=0.005(0.183+0.25)\\approx0.00217$ m, $0.32\\%$. Replace the $\\varphi$ encoder (larger sensitivity).",
      "note": null
    },
    {
      "id": "e24-1",
      "exam": "e24",
      "num": "1",
      "pts": 20,
      "topics": [
        "std3d",
        "sketch"
      ],
      "q": "$z=1-\\sqrt{(x-1)^2+\\frac{y^2}4}$. Shape, properties, traces with $x=0$, $y=0$, $z=0$.",
      "sol": "Elliptic cone, vertex $(1,0,1)$, opening downward, $z\\le1$. $x=0$: $z=1-\\sqrt{1+\\frac{y^2}4}$; $y=0$: $z=1-|x-1|$ (two lines); $z=0$: $(x-1)^2+\\frac{y^2}4=1$, ellipse centre $(1,0)$, radii 1 and 2.",
      "note": null
    },
    {
      "id": "e24-2",
      "exam": "e24",
      "num": "2",
      "pts": 20,
      "topics": [
        "revolve",
        "triple",
        "tangent"
      ],
      "q": "Paraboloid $z=x^2+y^2$. (a) Volume for $1\\le z\\le4$. (b) Tangent plane at $(1,2,5)$.",
      "sol": "(a) Discs of radius $\\sqrt z$: $V=\\pi\\int_1^4z\\,dz=\\tfrac{15}2\\pi$. (b) $p=5+2(x-1)+4(y-2)=2x+4y-5$.",
      "note": null
    },
    {
      "id": "e24-3",
      "exam": "e24",
      "num": "3",
      "pts": 20,
      "topics": [
        "areas",
        "dblvar"
      ],
      "q": "Base bounded by $y=0$, $y=1$, $y=x$, $y=\\sqrt{x-1}$; top $z=2x+xy$. Volume.",
      "sol": "$0\\le y\\le1$, $y\\le x\\le y^2+1$: $V=\\int_0^1\\!\\int_y^{y^2+1}(2x+xy)dx\\,dy=\\tfrac{239}{120}\\approx1.99$.",
      "note": null
    },
    {
      "id": "e24-4",
      "exam": "e24",
      "num": "4",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$f=\\frac{Fl^3}{3EI}$, $F=1000\\pm10$ N, $l=4\\pm0.01$ m, $E=210000$ N/mm², $I=0.000225\\pm0.0001$ m⁴. (a) Maximum relative error. (b) Is the approximation good?",
      "sol": "(a) $1\\%+3\\cdot0.25\\%+44.4\\%\\approx46.2\\%$. (b) No: the $I$ error is 44% of its value, far from small. Exact worst case ($I=0.000125$): $f$ is $1.83\\times$ nominal, i.e. +83%.",
      "note": null
    },
    {
      "id": "e24-5",
      "exam": "e24",
      "num": "5",
      "pts": 15,
      "topics": [
        "mass"
      ],
      "q": "Rock of length 6 m along $x$ ($-3\\le x\\le3$), cross-section $z=4-y^2$, $z\\ge0$. Centre of mass.",
      "sol": "Symmetry: $x_{CoM}=0$, $y_{CoM}=0$. $z_{CoM}=\\frac{\\int_{-2}^2\\frac12(4-y^2)^2dy}{\\int_{-2}^2(4-y^2)dy}=\\frac{256/15}{32/3}=\\tfrac85$ m.",
      "note": null
    },
    {
      "id": "e25f-1",
      "exam": "e25f",
      "num": "1",
      "pts": 10,
      "topics": [
        "inertia"
      ],
      "q": "Propeller between $y=\\pm\\frac{x^3-x}5$, $-1<x<1$ m, thickness 2 cm, $\\rho=2700$ kg/m³. $J_z$.",
      "sol": "Half-width $h=\\frac{x-x^3}5$ on $[0,1]$. $J_z=\\rho t\\cdot2\\int_0^1\\!\\int_{-h}^h(x^2+y^2)dy\\,dx=54\\cdot2\\int_0^1\\left(2x^2h+\\tfrac23h^3\\right)dx=\\tfrac{2259}{625}\\approx3.61$ kg·m².",
      "note": null
    },
    {
      "id": "e25f-2",
      "exam": "e25f",
      "num": "2",
      "pts": 20,
      "topics": [
        "revolve"
      ],
      "q": "Area enclosed by $y=\\sqrt x$ and $x=\\sqrt y$, about the $y$-axis.",
      "sol": "For $0\\le y\\le1$: $x$ from $y^2$ to $\\sqrt y$. $V=\\pi\\int_0^1(y-y^4)dy=\\tfrac3{10}\\pi$.",
      "note": null
    },
    {
      "id": "e25f-3",
      "exam": "e25f",
      "num": "3",
      "pts": 20,
      "topics": [
        "areas",
        "dblvar",
        "tangent"
      ],
      "q": "Base bounded by $y=0$, $y=-(x+2)$, $y=\\sqrt{-x}$; top $z=2x+xy$. (a) Volume. (b) Tangent plane at $(2,1,f(2,1))$.",
      "sol": "(a) Intersection at $(-4,2)$. $0\\le y\\le2$, $-y-2\\le x\\le-y^2$. $\\int_0^2\\!\\int_{-y-2}^{-y^2}x(2+y)dx\\,dy=-\\tfrac{274}{15}$: $z$ is negative over the whole base ($x<0$), so the enclosed volume is $\\tfrac{274}{15}\\approx18.3$. (b) $f=6$, $f_x=3$, $f_y=2$: $p=3x+2y-2$.",
      "note": "As printed, z = 2x + xy lies below the xy-plane on this base. The magnitude is the volume."
    },
    {
      "id": "e25f-4",
      "exam": "e25f",
      "num": "4",
      "pts": 20,
      "topics": [
        "totaldiff"
      ],
      "q": "$\\frac1f=\\frac1b+\\frac1v$, $b=2\\pm0.1$ cm, $v=3\\pm0.2$ cm. (a) Maximum relative error of $f$. (b) Good approximation?",
      "sol": "$f=\\frac{bv}{b+v}=1.2$. $f_b=\\frac{v^2}{(b+v)^2}=\\frac9{25}$, $f_v=\\frac{b^2}{(b+v)^2}=\\frac4{25}$. $e_f=0.036+0.032=0.068$, $5.67\\%$. (b) Yes: input errors are 5% and 6.7%; the exact worst case gives 5.66%.",
      "note": null
    },
    {
      "id": "e25f-5",
      "exam": "e25f",
      "num": "5",
      "pts": 20,
      "topics": [
        "std3d",
        "sketch"
      ],
      "q": "$z=-\\sqrt{4-\\frac{x^2}4-(y+1)^2}$: shape, domains, properties, traces $x=0$, $y=0$, $z=0$.",
      "sol": "$\\frac{x^2}{16}+\\frac{(y+1)^2}4+\\frac{z^2}4=1$, lower half ellipsoid, centre $(0,-1,0)$, radii 4, 2, 2. $-4\\le x\\le4$, $-3\\le y\\le1$, $-2\\le z\\le0$. $x=0$: $z=-\\sqrt{4-(y+1)^2}$; $y=0$: $z=-\\sqrt{3-\\frac{x^2}4}$; $z=0$: $\\frac{x^2}{16}+\\frac{(y+1)^2}4=1$.",
      "note": null
    },
    {
      "id": "e25a-1",
      "exam": "e25a",
      "num": "1",
      "pts": 20,
      "topics": [
        "std3d",
        "contour",
        "extrema"
      ],
      "q": "$z=10-x^2-(y+3)^2$. (a) Shape, contours $z=1$ and $z=9$, traces $x=0$ and $y=-3$. (b) Maximum.",
      "sol": "Paraboloid opening down, apex $(0,-3,10)$. $z=1$: circle radius 3 around $(0,-3)$; $z=9$: radius 1. $x=0$: $z=10-(y+3)^2$; $y=-3$: $z=10-x^2$. (b) $z_x=-2x=0$, $z_y=-2(y+3)=0$: $(0,-3,10)$.",
      "note": null
    },
    {
      "id": "e25a-2",
      "exam": "e25a",
      "num": "2",
      "pts": 20,
      "topics": [
        "revolve"
      ],
      "q": "Area between $y=x-5$ and $y={}^2\\!\\log x$, $y\\ge0$, about the $y$-axis.",
      "sol": "Meet at $(8,3)$. For $0\\le y\\le3$: inner $x=2^y$, outer $x=y+5$. $V=\\pi\\int_0^3\\big((y+5)^2-4^y\\big)dy=\\pi\\left(129-\\frac{63}{\\ln4}\\right)\\approx262.5$.",
      "note": null
    },
    {
      "id": "e25a-3",
      "exam": "e25a",
      "num": "3",
      "pts": 30,
      "topics": [
        "dblvar",
        "mass",
        "tangent"
      ],
      "q": "Base between $y=4$ and $y=x^2$; $0\\le z\\le y(4-x^2)$. (a) Volume. (b) $z_{CoM}$ integral. (c) Tangent plane at $(1,3,9)$.",
      "sol": "(a) $\\int_{-2}^2\\!\\int_{x^2}^4y(4-x^2)dy\\,dx=\\tfrac{8192}{105}\\approx78.0$. (b) $z_{CoM}=\\frac1V\\int_{-2}^2\\!\\int_{x^2}^4\\!\\int_0^{y(4-x^2)}z\\,dz\\,dy\\,dx$ ($=\\tfrac{452}{99}$). (c) $z_x=-2xy=-6$, $z_y=4-x^2=3$: $p=-6x+3y+6$.",
      "note": null
    },
    {
      "id": "e25a-4",
      "exam": "e25a",
      "num": "4",
      "pts": 20,
      "topics": [
        "totaldiff"
      ],
      "q": "$\\omega=\\sqrt{k/m}$, $f=50\\pm\\frac12$ Hz, $m=2\\pm0.02$ kg. (a) Maximum relative error of $k$. (b) Improve mass or frequency 10×?",
      "sol": "$k=4\\pi^2mf^2$: $\\frac{e_k}k=\\frac{0.02}2+2\\cdot\\frac{0.5}{50}=1\\%+2\\%=3\\%$. (b) Mass 10× better: 2.1%; frequency 10× better: 1.2%. Improve the frequency.",
      "note": null
    },
    {
      "id": "e25n-1",
      "exam": "e25n",
      "num": "1",
      "pts": 16,
      "topics": [
        "std3d",
        "contour"
      ],
      "q": "$x^2+\\frac14(y+2)^2=9-(z-1)^2$. (a) Shape. (b) Contours $z=1$, $z=2$. (c) Intersection with $y=0$.",
      "sol": "(a) $\\frac{x^2}9+\\frac{(y+2)^2}{36}+\\frac{(z-1)^2}9=1$: ellipsoid, centre $(0,-2,1)$, radii 3, 6, 3. (b) $z=1$: radii 3 and 6; $z=2$: $x^2+\\frac{(y+2)^2}4=8$, radii $2\\sqrt2$ and $4\\sqrt2$. (c) $x^2+(z-1)^2=8$: circle centre $(x,z)=(0,1)$, radius $2\\sqrt2$.",
      "note": null
    },
    {
      "id": "e25n-2",
      "exam": "e25n",
      "num": "2",
      "pts": 13,
      "topics": [
        "partial"
      ],
      "q": "$g=e^{-2t}\\cos(\\pi t+2x)$. $g_x$, $g_t$, $g_{tt}$.",
      "sol": "$g_x=-2e^{-2t}\\sin u$. $g_t=-e^{-2t}(2\\cos u+\\pi\\sin u)$. $g_{tt}=e^{-2t}\\big((4-\\pi^2)\\cos u+4\\pi\\sin u\\big)$, $u=\\pi t+2x$.",
      "note": null
    },
    {
      "id": "e25n-3",
      "exam": "e25n",
      "num": "3",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$k=\\frac{3EI}{L^3}$, $I=\\frac1{12}wh^3$, $h=1\\pm0.05$ mm, $w=20\\pm1$ mm. (a) Maximum relative error. (b) Dominant cause?",
      "sol": "$k=\\frac{Ewh^3}{4L^3}$: $\\frac{e_k}k=\\frac1{20}+3\\cdot\\frac{0.05}1=5\\%+15\\%=20\\%$. (b) Thickness: 15% against 5%.",
      "note": null
    },
    {
      "id": "e25n-4",
      "exam": "e25n",
      "num": "4",
      "pts": 14,
      "topics": [
        "dblconst",
        "tangent"
      ],
      "q": "$z=4-2x^2-\\frac12y^2$ over $-1\\le x\\le1$, $-2\\le y\\le2$. (a) Volume. (b) Tangent plane at $(1,0)$.",
      "sol": "(a) $\\tfrac{64}3$. (b) $z(1,0)=2$, $z_x=-4$, $z_y=0$: $p=6-4x$.",
      "note": null
    },
    {
      "id": "e25n-5",
      "exam": "e25n",
      "num": "5",
      "pts": 18,
      "topics": [
        "revolve"
      ],
      "q": "Area between $y=0$, $y=80$, $y=4x-80$ and $y=\\frac1{10}x^2-10$ (mm), about the $y$-axis; $\\rho=0.0045$ g/mm³. Mass.",
      "sol": "Inner $x=\\sqrt{10(y+10)}$, outer $x=\\frac{y+80}4$. $V=\\pi\\int_0^{80}\\left(\\frac{(y+80)^2}{16}-10(y+10)\\right)dy=\\tfrac{104000}3\\pi\\approx1.089\\cdot10^5$ mm³. $m=\\rho V=156\\pi\\approx490$ g.",
      "note": null
    },
    {
      "id": "e25n-6",
      "exam": "e25n",
      "num": "6",
      "pts": 14,
      "topics": [
        "mass"
      ],
      "q": "Drone arm, side view between $z=0.4x$ and $z=30+0.2x$ for $0\\le x\\le100$ mm, thickness 10 mm, $V=20000$ mm³. $z_{CoM}$.",
      "sol": "$z_{CoM}=\\frac{10}{20000}\\int_0^{100}\\tfrac12\\big((30+0.2x)^2-(0.4x)^2\\big)dx=27.5$ mm.",
      "note": null
    },
    {
      "id": "e26-1a-b",
      "exam": "e26",
      "num": "1a-b",
      "pts": 15,
      "topics": [
        "contour",
        "std3d"
      ],
      "q": "$z=\\sqrt{4+x^2+y^2}$. (a) Contours $z=\\sqrt5$, $z=4$. (b) Describe.",
      "sol": "(a) Circles $x^2+y^2=1$ and $x^2+y^2=12$ (radius $2\\sqrt3$). (b) $z^2-x^2-y^2=4$, $z\\ge2$: top sheet of a two-sheeted hyperboloid, vertex $(0,0,2)$, axis the $z$-axis; looks like a cone with a rounded tip.",
      "note": null
    },
    {
      "id": "e26-1c-d",
      "exam": "e26",
      "num": "1c-d",
      "pts": 20,
      "topics": [
        "triple",
        "revolve"
      ],
      "q": "Volume enclosed with $z=10$: (c) double or triple integral, (d) compute by revolution.",
      "sol": "(c) $x^2+y^2=96$: $4\\int_0^{4\\sqrt6}\\!\\int_0^{\\sqrt{96-x^2}}\\!\\int_{\\sqrt{4+x^2+y^2}}^{10}dz\\,dy\\,dx$. (d) Discs radius $\\sqrt{z^2-4}$: $V=\\pi\\int_2^{10}(z^2-4)dz=\\tfrac{896}3\\pi\\approx938.3$.",
      "note": null
    },
    {
      "id": "e26-1e",
      "exam": "e26",
      "num": "1e",
      "pts": 10,
      "topics": [
        "tangent"
      ],
      "q": "Tangent plane at $(4,8,9)$.",
      "sol": "Note $\\sqrt{4+16+64}=\\sqrt{84}\\neq9$; the official solution uses $z_x=\\frac x{\\sqrt{84}}$, $z_y=\\frac y{\\sqrt{84}}$ at $(4,8)$ with height 9: $p=\\frac{4}{\\sqrt{84}}(x-4)+\\frac{8}{\\sqrt{84}}(y-8)+9\\approx0.436x+0.873y+0.271$.",
      "note": "(4,8,9) is not on the surface (z(4,8) = √84 ≈ 9.17). The official solution sheet also has this, and simplifies 4/√84 to 2/21 in one step, which is wrong: 4/√84 ≈ 0.436."
    },
    {
      "id": "e26-2",
      "exam": "e26",
      "num": "2",
      "pts": 15,
      "topics": [
        "totaldiff"
      ],
      "q": "$V_n=\\frac p{p_n}\\frac{T_n}TV$, $V_n=1.5$ m³, $p=100000\\pm200$ Pa, $T=260\\pm10$ K. Maximum relative error in $V$.",
      "sol": "$V=\\frac{V_np_nT}{pT_n}\\approx1.4467$ m³. Powers $p^{-1}T^1$: $\\frac{200}{100000}+\\frac{10}{260}=0.2\\%+3.85\\%=4.05\\%$.",
      "note": null
    },
    {
      "id": "e26-3",
      "exam": "e26",
      "num": "3",
      "pts": 20,
      "topics": [
        "dblvar"
      ],
      "q": "Volume bounded by $z=0$, $z=2xe^{(1-y)^3}$, $x=0$, $y=0$, $x+y=1$.",
      "sol": "$\\int_0^1\\!\\int_0^{1-y}2xe^{(1-y)^3}dx\\,dy=\\int_0^1(1-y)^2e^{(1-y)^3}dy=\\left[-\\tfrac13e^{(1-y)^3}\\right]_0^1=\\frac{e-1}3\\approx0.573$.",
      "note": "The official solution writes 1/3 − e/3 = −0.5728: a sign slip. A volume is positive: (e − 1)/3."
    },
    {
      "id": "e26-4",
      "exam": "e26",
      "num": "4",
      "pts": 10,
      "topics": [
        "mass",
        "triple"
      ],
      "q": "Bounded by $z=0$, $z=\\sin(\\frac x2+\\frac y2)$, $x=0$, $y=2$, $y=x^2$. Integral for $z_{CoM}$.",
      "sol": "$z_{CoM}=\\dfrac{\\int_0^{\\sqrt2}\\!\\int_{x^2}^2\\!\\int_0^{\\sin(\\frac x2+\\frac y2)}z\\,dz\\,dy\\,dx}{\\int_0^{\\sqrt2}\\!\\int_{x^2}^2\\!\\int_0^{\\sin(\\frac x2+\\frac y2)}dz\\,dy\\,dx}$, or with $0\\le y\\le2$, $0\\le x\\le\\sqrt y$.",
      "note": null
    }
  ],
  "exams": [
    {
      "id": "e17",
      "name": "Jan 2018",
      "full": "15 January 2018 (MATH4)",
      "min": null
    },
    {
      "id": "e18r",
      "name": "Mar 2018 resit",
      "full": "12 March 2018 resit (MATH4)",
      "min": null
    },
    {
      "id": "e18",
      "name": "Oct 2018",
      "full": "26 October 2018",
      "min": 100
    },
    {
      "id": "e19",
      "name": "Nov 2019",
      "full": "8 November 2019",
      "min": 100
    },
    {
      "id": "e22",
      "name": "Nov 2022",
      "full": "3 November 2022",
      "min": 100
    },
    {
      "id": "e24",
      "name": "Nov 2024",
      "full": "7 November 2024",
      "min": 90
    },
    {
      "id": "e25f",
      "name": "Feb 2025 resit",
      "full": "6 February 2025 resit",
      "min": 90
    },
    {
      "id": "e25a",
      "name": "Apr 2025",
      "full": "15 April 2025",
      "min": 90
    },
    {
      "id": "e25n",
      "name": "Nov 2025",
      "full": "4 November 2025",
      "min": 90
    },
    {
      "id": "e26",
      "name": "Nov 2026",
      "full": "2 November 2026 (with official solutions)",
      "min": 90
    }
  ],
  "mock": {
    "minutes": 90,
    "qs": [
      {
        "pts": 18,
        "topics": [
          "std3d",
          "contour",
          "sketch"
        ],
        "q": "Given $z=3-\\sqrt{4-(x+1)^2-\\frac{y^2}9}$. (a) What shape is this? Give centre, radii and the domains of $x$, $y$ and $z$. (b) Draw the contour lines $z=2$ and $z=3$ in one diagram. (c) Give the intersections with the planes $x=0$, $y=0$ and $z=0$.",
        "sol": "(a) $(z-3)^2=4-(x+1)^2-\\frac{y^2}9\\Rightarrow\\frac{(x+1)^2}4+\\frac{y^2}{36}+\\frac{(z-3)^2}4=1$ with $z\\le3$: lower half ellipsoid, centre $(-1,0,3)$, radii 2, 6, 2. $-3\\le x\\le1$, $-6\\le y\\le6$, $1\\le z\\le3$. (b) $(x+1)^2+\\frac{y^2}9=4-(z-3)^2$. $z=3$: radii 2 and 6. $z=2$: $=3$, radii $\\sqrt3$ and $3\\sqrt3$. (c) $x=0$: $z=3-\\sqrt{3-\\frac{y^2}9}$. $y=0$: $z=3-\\sqrt{4-(x+1)^2}$, lower semicircle radius 2 around $(-1,3)$. $z=0$: no intersection, because $z\\ge1$."
      },
      {
        "pts": 15,
        "topics": [
          "totaldiff"
        ],
        "q": "A pendulum gives $g=\\frac{4\\pi^2L}{T^2}$. Measured: $L=0.800\\pm0.002$ m, $T=1.80\\pm0.01$ s. (a) Maximum relative error of $g$ with the total differential. (b) Which measurement should be improved?",
        "sol": "(a) $g_n=9.75$ m/s². $g_L=\\frac{4\\pi^2}{T^2}$, $g_T=-\\frac{8\\pi^2L}{T^3}$. $e_g=|g_L|0.002+|g_T|0.01\\approx0.0244+0.1083=0.133$ m/s², relative $\\frac{0.002}{0.8}+2\\cdot\\frac{0.01}{1.8}=0.25\\%+1.11\\%=1.36\\%$. (b) The period: it contributes 1.11% against 0.25%."
      },
      {
        "pts": 22,
        "topics": [
          "areas",
          "dblvar",
          "mass"
        ],
        "q": "A solid has its base between $y=x^2$ and $y=2x$, is bounded below by $z=0$ and above by $z=x+y$. (a) Sketch the base and describe it in two ways. (b) Calculate the volume. (c) Write the integral for $z_{CoM}$ (do not calculate).",
        "sol": "(a) $0\\le x\\le2,\\;x^2\\le y\\le2x$ or $0\\le y\\le4,\\;\\frac y2\\le x\\le\\sqrt y$. (b) $\\int_0^2\\!\\int_{x^2}^{2x}(x+y)dy\\,dx=\\int_0^2\\left(4x^2-x^3-\\tfrac12x^4\\right)dx=\\tfrac{32}3-4-\\tfrac{16}5=\\tfrac{52}{15}$. (c) $z_{CoM}=\\frac{15}{52}\\int_0^2\\!\\int_{x^2}^{2x}\\!\\int_0^{x+y}z\\,dz\\,dy\\,dx$ ($=\\tfrac{151}{91}\\approx1.66$)."
      },
      {
        "pts": 15,
        "topics": [
          "revolve"
        ],
        "q": "The area between $y=\\sqrt x$ and $y=\\frac x2$ is revolved. (a) Volume about the $x$-axis. (b) Volume about the $y$-axis.",
        "sol": "Intersections $x=0$ and $x=4$. (a) $\\pi\\int_0^4\\left(x-\\frac{x^2}4\\right)dx=\\pi\\left(8-\\tfrac{16}3\\right)=\\tfrac83\\pi$. (b) $0\\le y\\le2$, inner $x=y^2$, outer $x=2y$: $\\pi\\int_0^2(4y^2-y^4)dy=\\tfrac{64}{15}\\pi$."
      },
      {
        "pts": 15,
        "topics": [
          "inertia"
        ],
        "q": "A steel plate ($\\rho=7800$ kg/m³, $t=0.01$ m) is bounded by $y=0$, $x=2$ and $y=\\frac x2$ (m). Calculate $J_z$.",
        "sol": "$J_z=\\rho t\\int_0^2\\!\\int_0^{x/2}(x^2+y^2)dy\\,dx=78\\int_0^2\\left(\\tfrac{x^3}2+\\tfrac{x^3}{24}\\right)dx=78\\cdot\\tfrac{13}{24}\\cdot4=169$ kg·m²."
      },
      {
        "pts": 15,
        "topics": [
          "tangent",
          "gradient",
          "partial"
        ],
        "q": "Given $z=xe^{xy}$. (a) Find $z_x$ and $z_y$. (b) Tangent plane at $(1,0,1)$. (c) Gradient at $(1,0)$ and its meaning.",
        "sol": "(a) $z_x=e^{xy}+xye^{xy}=(1+xy)e^{xy}$, $z_y=x^2e^{xy}$. (b) $z_x=1$, $z_y=1$: $p=1+(x-1)+y=x+y$. (c) $\\nabla z=(1,1)$: steepest ascent in the direction $(1,1)$ with slope $\\sqrt2$."
      }
    ]
  },
  "flags": [
    "<b>Gradient</b> is named in the reader but never worked out; the platform uses the standard definition, as the 2017 to 2022 exams do.",
    "<b>Reader exercise 6.1</b>: the answer prints ≈ 6586.7 kg; $\\tfrac{197600}3$ is ≈ 65 867 kg.",
    "<b>Reader exercise 6.7a</b>: prints $2\\pi HR^2$ for the cylinder; correct is $\\pi HR^2$.",
    "<b>Reader exercise 3.2b</b>: the pressure difference is $-0.00035$ (the reader drops the minus sign).",
    "<b>Nov 2026 official solution, ex. 3</b>: sign slip; the volume is $\\frac{e-1}3\\approx0.573$.",
    "<b>Nov 2026 ex. 1e</b>: $(4,8,9)$ is not on the surface; the official simplification $\\frac{4}{\\sqrt{84}}=\\frac2{21}$ is wrong.",
    "<b>Feb 2025 ex. 3</b>: as printed the top surface is below the $xy$-plane; the platform gives the magnitude.",
    "<b>Oct 2018 ex. 5</b> and <b>Nov 2019 ex. 5</b>: wording is ambiguous or lost in print; both readings or sensible levels are given.",
    "Second derivatives, extremes and paraboloids/cones/hyperboloids come from exams, not reader sections; they are marked on their topics."
  ]
};
