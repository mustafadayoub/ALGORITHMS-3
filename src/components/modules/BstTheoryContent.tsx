export function BstTheoryContent() {
  return (
    <div className="prose-ar space-y-8">
      <section>
        <h2>1. تعريف شجرة البحث الثنائية (BST)</h2>
        <p>
          <strong>شجرة البحث الثنائية</strong> (Binary Search Tree) هي شجرة ثنائية
          تحقق فيها الخاصية التالية لكل عقدة{" "}
          <code>n</code>:
        </p>
        <div className="formula">
          ∀ n: max(يسار) &lt; n &lt; min(يمين)
        </div>
        <p>
          أي: كل القيم في الشجرة اليسرى <strong>أصغر</strong> من قيمة العقدة،
          وكل القيم في الشجرة اليمنى <strong>أكبر</strong> منها. هذا يسمح
          بالبحث والإدراج بسرعة O(log n) في الشجرة المتوازنة.
        </p>
      </section>

      <section>
        <h2>2. بناء الشجرة بالإدراج (Insertion)</h2>
        <p>نُدرج القيم <strong>بالترتيب المعطى</strong> — ترتيب الإدراج يحدد شكل الشجرة.</p>
        <h3>خوارزمية الإدراج</h3>
        <ol className="list-decimal space-y-2 pr-6">
          <li>إذا الشجرة فارغة → أنشئ عقدة جذر بالقيمة.</li>
          <li>قارن القيمة الجديدة مع الجذر الحالي.</li>
          <li>إذا أصغر → انزل يساراً؛ إذا أكبر → انزل يميناً.</li>
          <li>كرر حتى تجد موقعاً فارغاً (NULL) ثم أدرج هناك.</li>
        </ol>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
          <p className="font-bold text-cyan-300">مثال — تمرين 1:</p>
          <p className="mt-2 font-mono text-slate-300">
            40, 20, 60, 10, 30, 50, 70
          </p>
          <ul className="mt-2 list-disc pr-6 text-slate-400">
            <li>الجذر = 40</li>
            <li>الورقات = 10، 30، 50، 70 → عدد الورقات = 4</li>
            <li>الارتفاع Height = 2</li>
            <li>Inorder = 10 20 30 40 50 60 70</li>
          </ul>
        </div>
        <h3>إدراج 55 (بعد بناء التمرين 1)</h3>
        <p className="font-mono text-sm text-slate-300">
          55 &gt; 40 → يمين | 55 &lt; 60 → يسار | 55 &gt; 50 → يمين → إدراج 55
          يمين 50
        </p>
      </section>

      <section>
        <h2>3. البحث (Searching)</h2>
        <p>نفس منطق الإدراج — نقارن وننزل يساراً أو يميناً حتى:</p>
        <ul>
          <li>نجد القيمة → <strong>Found</strong></li>
          <li>نصل إلى NULL → <strong>غير موجود</strong></li>
        </ul>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
          <p className="font-bold text-cyan-300">بحث عن 45 (تمرين 1):</p>
          <p className="mt-2 font-mono">
            45 &gt; 40 → يمين | 45 &lt; 60 → يسار | 45 &lt; 50 → يسار فارغ
          </p>
          <p className="mt-2 text-amber-300">
            مسار البحث: 40 → 60 → 50 → null — غير موجود
          </p>
        </div>
      </section>

      <section>
        <h2>4. الحذف (Deletion) — ثلاث حالات</h2>

        <h3>الحالة 1: عقدة ورقة (بدون أبناء)</h3>
        <p>حذف مباشر — نزيل العقدة ونُحدّث مؤشر الأب إلى NULL.</p>

        <h3>الحالة 2: عقدة لها ابن واحد</h3>
        <p>
          نربط الأب مباشرة بالابن الوحيد، متجاوزين العقدة المحذوفة.
        </p>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
          <p className="font-bold text-emerald-300">مثال تمرين 3 — حذف 35:</p>
          <p>العقدة 35 لها ابن واحد (32). نربط الأب 40 مع 32 مباشرة.</p>
        </div>

        <h3>الحالة 3: عقدة لها ابنان</h3>
        <p>نستخدم <strong>Inorder Successor</strong> أو Predecessor:</p>
        <ul>
          <li>
            <strong>Successor</strong> = أصغر عنصر في الشجرة اليمنى (أقصى يسار
            الفرع الأيمن)
          </li>
          <li>
            <strong>Predecessor</strong> = أكبر عنصر في الشجرة اليسرى
          </li>
        </ul>
        <ol className="list-decimal space-y-2 pr-6">
          <li>نستبدل قيمة العقدة المحذوفة بقيمة Successor</li>
          <li>نحذف عقدة Successor من موضعها الأصلي</li>
        </ol>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
          <p className="font-bold text-rose-300">مثال تمرين 1 — حذف 20:</p>
          <p>20 لها طفلان. Successor = 30 (أصغر في اليمين).</p>
          <p className="mt-1">① استبدل 20 بـ 30 &nbsp; ② احذف 30 الأصلية</p>
          <p className="mt-2">الورقات بعد الحذف: 10، 55، 70 → العدد = 3</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm">
          <p className="font-bold text-rose-300">مثال تمرين 3 — حذف 70:</p>
          <p>70 لها ابنان. Successor = 75. نستبدل 70 بـ 75 ثم نحذف 75.</p>
        </div>
      </section>

      <section>
        <h2>5. خصائص الشجرة (من المحاضرة)</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              title: "عدد العقد Nodes",
              desc: "مجموع كل العقد في الشجرة",
              ex: "تمرين 3 النهائي = 10",
            },
            {
              title: "عدد الورقات Leaves",
              desc: "عقد بدون أبناء (left = right = NULL)",
              ex: "تمرين 1 بعد حذف 20 = 3",
            },
            {
              title: "الارتفاع Height",
              desc: "أطول مسار من الجذر إلى ورقة (عدد الحواف)",
              ex: "تمرين 3: 50→30→40→32 = 3",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <p className="font-bold text-white">{item.title}</p>
              <p className="mt-1 text-sm text-slate-400">{item.desc}</p>
              <p className="mt-2 text-xs text-cyan-400">{item.ex}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>6. اجتيازات الشجرة (Traversals)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2 text-right">النوع</th>
                <th className="py-2 text-right">الترتيب</th>
                <th className="py-2 text-right">الصيغة</th>
                <th className="py-2 text-right">في BST</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr className="border-b border-white/5">
                <td className="py-2 font-medium text-cyan-300">Inorder</td>
                <td className="py-2">يسار → جذر → يمين</td>
                <td className="py-2 font-mono text-xs">Infix</td>
                <td className="py-2">مرتب تصاعدياً ✓</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2 font-medium text-violet-300">Preorder</td>
                <td className="py-2">جذر → يسار → يمين</td>
                <td className="py-2 font-mono text-xs">Prefix</td>
                <td className="py-2">نسخ الشجرة</td>
              </tr>
              <tr>
                <td className="py-2 font-medium text-emerald-300">Postorder</td>
                <td className="py-2">يسار → يمين → جذر</td>
                <td className="py-2 font-mono text-xs">Postfix</td>
                <td className="py-2">حذف الشجرة</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          <strong>اختبار BST:</strong> إذا كان Inorder مرتباً تصاعدياً، فالشجرة
          BST صحيحة.
        </p>
      </section>

      <section>
        <h2>7. Successor و Predecessor (تمرين 3)</h2>
        <p>في Inorder المرتب، لأي عقدة:</p>
        <ul>
          <li>
            <strong>Successor</strong> = العقدة التالية في Inorder
          </li>
          <li>
            <strong>Predecessor</strong> = العقدة السابقة في Inorder
          </li>
        </ul>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4 font-mono text-sm">
          <p>للعقدة 60:</p>
          <p className="text-cyan-300">Successor = 65</p>
          <p className="text-violet-300">Predecessor = 50</p>
        </div>
      </section>

      <section>
        <h2>8. الأب والأبناء (Parent & Children)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-slate-400">
                <th className="py-2 text-right">العقدة</th>
                <th className="py-2 text-right">الأب Parent</th>
                <th className="py-2 text-right">الأبناء Children</th>
              </tr>
            </thead>
            <tbody className="text-slate-300">
              <tr className="border-b border-white/5">
                <td className="py-2">60</td>
                <td className="py-2">75</td>
                <td className="py-2">65</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2">30</td>
                <td className="py-2">50</td>
                <td className="py-2">20، 40</td>
              </tr>
              <tr>
                <td className="py-2">75</td>
                <td className="py-2">50</td>
                <td className="py-2">60، 80</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          * بعد عمليات تمرين 3 (إدراج 32، 75، حذف 35، 70)
        </p>
      </section>

      <section>
        <h2>9. ملخص التمارين الثلاثة</h2>
        <div className="space-y-3">
          {[
            {
              t: "تمرين 1",
              v: "40,20,60,10,30,50,70 → +55, -20, بحث 45",
            },
            {
              t: "تمرين 2",
              v: "45,25,65,15,35,55,75,10,20,30,40 → +50, -25, بحث 60",
            },
            {
              t: "تمرين 3",
              v: "50,30,70,... → +32,+75, بحث 65/55, -35,-70, traversals",
            },
          ].map((ex) => (
            <div
              key={ex.t}
              className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              <span className="font-bold text-white">{ex.t}:</span>{" "}
              <span className="text-slate-400">{ex.v}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
