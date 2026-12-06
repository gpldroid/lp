// تحديث السنة تلقائياً في الفوتر
        document.getElementById('current-year').textContent = new Date().getFullYear();

        // قاعدة بيانات افتراضية للمنتجات (كبار وصغار - إناث وذكور)
        const products = [
            {
                id: 1,
                name: "طقم كاجوال رجالي أنيق",
                category: "men",
                categoryLabel: "رجال (كبار)",
                price: 249,
                sizes: ["M", "L", "XL", "XXL"],
                image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
                badge: "الأكثر مبيعاً"
            },
            {
                id: 2,
                name: "فستان عصري راقي للنساء",
                category: "women",
                categoryLabel: "نساء (كبار)",
                price: 279,
                sizes: ["S", "M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
                badge: "جديد"
            },
            {
                id: 3,
                name: "طقم رياضي مريح للأولاد",
                category: "boys",
                categoryLabel: "أطفال (ذكور)",
                price: 159,
                sizes: ["4 سنوات", "6 سنوات", "8 سنوات", "10 سنوات"],
                image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80",
                badge: "تخفيض"
            },
            {
                id: 4,
                name: "فستان بناتي قطني مزركش",
                category: "girls",
                categoryLabel: "أطفال (إناث)",
                price: 169,
                sizes: ["3 سنوات", "5 سنوات", "7 سنوات", "9 سنوات"],
                image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=600&q=80",
                badge: "جديد"
            },
            {
                id: 5,
                name: "قميص رجالي كلاسيك قطن 100%",
                category: "men",
                categoryLabel: "رجال (كبار)",
                price: 189,
                sizes: ["M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
                badge: ""
            },
            {
                id: 6,
                name: "طقم نسائي عملي وأنيق",
                category: "women",
                categoryLabel: "نساء (كبار)",
                price: 299,
                sizes: ["S", "M", "L", "XL"],
                image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80",
                badge: "مميز"
            },
            {
                id: 7,
                name: "جاكيت جينز عصري للأولاد",
                category: "boys",
                categoryLabel: "أطفال (ذكور)",
                price: 199,
                sizes: ["6 سنوات", "8 سنوات", "10 سنوات", "12 سنة"],
                image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80",
                badge: ""
            },
            {
                id: 8,
                name: "طقم صيفي أنيق للبنات",
                category: "girls",
                categoryLabel: "أطفال (إناث)",
                price: 149,
                sizes: ["4 سنوات", "6 سنوات", "8 سنوات", "10 سنوات"],
                image: "https://images.unsplash.com/photo-1621452773781-0f992fd195cb?auto=format&fit=crop&w=600&q=80",
                badge: "الأكثر طلباً"
            }
        ];

        let cart = [];
        let currentFilter = 'all';

        // دالة عرض المنتجات في الشبكة
        function renderProducts(items) {
            const grid = document.getElementById('products-grid');
            grid.innerHTML = '';

            if (items.length === 0) {
                grid.innerHTML = `
                    <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-slate-200">
                        <i class="fas fa-search text-4xl text-slate-300 mb-3"></i>
                        <p class="text-slate-600 font-bold">لم يتم العثور على ملابس تطابق بحثك.</p>
                    </div>
                `;
                return;
            }

            items.forEach(product => {
                const card = document.createElement('article');
                card.className = 'bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition flex flex-col justify-between group';
                
                const badgeHTML = product.badge 
                    ? `<span class="absolute top-3 right-3 bg-brand-gold text-brand-navy text-xs font-black px-3 py-1 rounded-full shadow">${product.badge}</span>` 
                    : '';

                const sizesOptions = product.sizes.map(size => `<option value="${size}">${size}</option>`).join('');

                card.innerHTML = `
                    <div>
                        <div class="relative h-64 overflow-hidden bg-slate-100">
                            ${badgeHTML}
                            <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/500x600/061178/FFC800?text=Lixus+Products'" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                            <span class="absolute bottom-3 left-3 bg-brand-navy/90 text-white text-xs font-semibold px-2.5 py-1 rounded-lg">
                                ${product.categoryLabel}
                            </span>
                        </div>
                        <div class="p-5">
                            <h3 class="text-lg font-extrabold text-brand-navy mb-1">${product.name}</h3>
                            <p class="text-xl font-black text-slate-900 mb-3">${product.price} <span class="text-sm font-bold text-slate-500">درهم</span></p>
                            
                            <div class="mb-2">
                                <label for="size-${product.id}" class="block text-xs font-bold text-slate-500 mb-1">اختر المقاس:</label>
                                <select id="size-${product.id}" class="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-bold text-slate-700 focus:border-brand-navy outline-none">
                                    ${sizesOptions}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div class="px-5 pb-5 pt-0 flex gap-2">
                        <button onclick="addToCart(${product.id})" class="flex-1 bg-brand-navy hover:bg-brand-navyDark text-white font-bold py-2.5 px-3 rounded-xl text-sm transition flex items-center justify-center gap-1.5 cursor-pointer">
                            <i class="fas fa-cart-plus text-brand-gold"></i>
                            <span>أضف للسلة</span>
                        </button>
                        <button onclick="orderDirectWhatsApp(${product.id})" title="طلب سريع عبر واتساب" class="bg-green-600 hover:bg-green-500 text-white p-2.5 rounded-xl transition flex items-center justify-center cursor-pointer">
                            <i class="fab fa-whatsapp text-lg"></i>
                        </button>
                    </div>
                `;
                grid.appendChild(card);
            });
        }

        // فلترة المنتجات حسب القسم
        function filterProducts(category, shouldScroll = false) {
            currentFilter = category;
            
            // تحديث مظهر الأزرار
            document.querySelectorAll('.filter-btn').forEach(btn => {
                if (btn.dataset.filter === category) {
                    btn.className = 'filter-btn active bg-brand-navy text-white font-bold px-5 py-2.5 rounded-xl text-sm shadow-sm transition cursor-pointer';
                } else {
                    btn.className = 'filter-btn bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 font-bold px-5 py-2.5 rounded-xl text-sm transition cursor-pointer';
                }
            });

            const searchQuery = document.getElementById('search-input').value.trim().toLowerCase();
            const filtered = products.filter(p => {
                const matchCat = category === 'all' || p.category === category;
                const matchSearch = p.name.toLowerCase().includes(searchQuery) || p.categoryLabel.toLowerCase().includes(searchQuery);
                return matchCat && matchSearch;
            });

            renderProducts(filtered);

            // التمرير إلى المنتجات عند اختيار قسم من بطاقة أو رابط مباشر
            if (shouldScroll) {
                document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }

        // البحث النصي
        function searchProducts() {
            filterProducts(currentFilter);
        }

        // إضافة منتج إلى السلة
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const sizeSelect = document.getElementById(`size-${productId}`);
            const selectedSize = sizeSelect ? sizeSelect.value : product.sizes[0];

            const existingIndex = cart.findIndex(item => item.id === productId && item.size === selectedSize);
            if (existingIndex > -1) {
                cart[existingIndex].quantity += 1;
            } else {
                cart.push({
                    ...product,
                    size: selectedSize,
                    quantity: 1
                });
            }

            updateCartUI();
            showToast(`تمت إضافة "${product.name}" (${selectedSize}) إلى طلبيتك`);
        }

        // تحديث واجهة السلة
        function updateCartUI() {
            const badge = document.getElementById('cart-badge');
            const itemsContainer = document.getElementById('cart-items');
            const totalEl = document.getElementById('cart-total');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            badge.textContent = totalItems;

            if (cart.length === 0) {
                itemsContainer.innerHTML = `
                    <div class="text-center py-12 text-slate-400">
                        <i class="fas fa-shopping-basket text-5xl mb-3 text-slate-300"></i>
                        <p class="font-bold text-slate-600">سلة الطلبيات فارغة حالياً</p>
                        <p class="text-xs mt-1">اختر الملابس التي تعجبك وأضفها هنا لإرسالها عبر الواتساب</p>
                    </div>
                `;
                totalEl.textContent = '0 درهم';
                return;
            }

            let totalPrice = 0;
            itemsContainer.innerHTML = cart.map((item, index) => {
                totalPrice += item.price * item.quantity;
                return `
                    <div class="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover shrink-0">
                        <div class="flex-1">
                            <h4 class="font-bold text-sm text-brand-navy">${item.name}</h4>
                            <span class="text-xs text-slate-500 block">المقاس: <strong>${item.size}</strong></span>
                            <span class="text-sm font-black text-slate-800">${item.price * item.quantity} درهم</span>
                        </div>
                        <div class="flex flex-col items-center gap-1">
                            <div class="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2 py-0.5">
                                <button onclick="changeQty(${index}, 1)" class="text-brand-navy font-bold hover:text-brand-gold cursor-pointer">+</button>
                                <span class="text-xs font-bold">${item.quantity}</span>
                                <button onclick="changeQty(${index}, -1)" class="text-brand-navy font-bold hover:text-red-500 cursor-pointer">-</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');

            totalEl.textContent = `${totalPrice} درهم`;
        }

        // تغيير الكمية في السلة
        function changeQty(index, delta) {
            cart[index].quantity += delta;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            updateCartUI();
        }

        // إرسال السلة كاملة عبر واتساب
        function checkoutWhatsApp() {
            if (cart.length === 0) {
                showToast('المرجو إضافة منتج واحد على الأقل أولاً');
                return;
            }

            let message = "السلام عليكم متجر *Lixus Products*، أرغب في طلب الملابس التالية:\n\n";
            let total = 0;

            cart.forEach((item, i) => {
                const sub = item.price * item.quantity;
                total += sub;
                message += `${i + 1}. *${item.name}* (${item.categoryLabel})\n   - المقاس: ${item.size} | الكمية: ${item.quantity} | السعر: ${sub} درهم\n`;
            });

            message += `\n*المجموع الإجمالي:* ${total} درهم\nالمرجو تأكيد توفر المقاسات.`;
            
            const whatsappUrl = `https://wa.me/212668543004?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        }

        // طلب منتج واحد مباشرة عبر واتساب
        function orderDirectWhatsApp(productId) {
            const product = products.find(p => p.id === productId);
            const sizeSelect = document.getElementById(`size-${productId}`);
            const selectedSize = sizeSelect ? sizeSelect.value : product.sizes[0];

            const message = `السلام عليكم *Lixus Products*، أرغب في طلب هذا المنتج:\n- *${product.name}* (${product.categoryLabel})\n- المقاس: *${selectedSize}*\n- الثمن: *${product.price} درهم*`;
            const whatsappUrl = `https://wa.me/212668543004?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        }

        // فتح وإغلاق السلة
        function toggleCart() {
            const modal = document.getElementById('cart-modal');
            modal.classList.toggle('hidden');
        }

        // فتح وإغلاق قائمة الهاتف
        function toggleMobileMenu() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
        }

        // إظهار إشعار منبثق
        function showToast(text) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').textContent = text;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }

        // تشغيل العرض الأولي عند تحميل الصفحة
        window.addEventListener('DOMContentLoaded', () => {
            renderProducts(products);
            updateCartUI();

            // دعم روابط الأقسام القادمة من صفحة الأقسام أو من روابط خارجية
            const requestedCategory = new URLSearchParams(window.location.search).get('category');
            const validCategories = ['all', 'men', 'women', 'boys', 'girls'];
            if (validCategories.includes(requestedCategory)) {
                filterProducts(requestedCategory);
                if (requestedCategory !== 'all') {
                    requestAnimationFrame(() => {
                        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    });
                }
            }
        });
