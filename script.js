// ==================== CẤU HÌNH SERVER (FIREBASE REALTIME DB) ====================
const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBEs_Xv4ZDoKibi7CeoXLN13epG6Yp1Ap4",
    authDomain: "genie-d883e.firebaseapp.com",
    // TODO: Dán đường dẫn Realtime Database của bạn vào dòng dưới (VD: https://genie-d883e-default-rtdb.asia-southeast1.firebasedatabase.app)
    databaseURL: "https://genie-70174-default-rtdb.asia-southeast1.firebasedatabase.app/",
    projectId: "genie-d883e",
    storageBucket: "genie-d883e.firebasestorage.app",
    messagingSenderId: "454703841986",
    appId: "1:454703841986:web:a17e064eae1d131f9a315b",
    measurementId: "G-NRTNVJ11WL"
};

let db = null;
let serverConnected = false;

function initServerSync() {
    if (
        typeof firebase === 'undefined' ||
        !FIREBASE_CONFIG.databaseURL ||
        FIREBASE_CONFIG.databaseURL.includes('YOUR_PROJECT')
    ) {
        console.warn('Chưa cấu hình FIREBASE_CONFIG.databaseURL. Đang dùng tạm bộ nhớ cục bộ.');
        return false;
    }
    if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
    }
    db = firebase.database();
    serverConnected = true;
    return true;
}

// Dữ liệu mặc định
const defaultStoreInfo = {
    name: "Genie",
    tagline: "Thần đèn pha nước",
    address: "83/19 Lê Văn Thọ",
    hours: "8h00-22h00",
    phone: "0965618445",
    deliveryFee: 15000,
    feePerKm: 5000,
    autoAcceptOrders: false,
    googleMapsApiKey: "",
    coverImg: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80"
};

const defaultCategories = [
    { id: 'coffee', name: 'Cà phê cơ bản' },
    { id: 'banhmi', name: 'Bánh mì' },
    { id: 'craftbeer', name: 'Bia thủ công' }
];

function createDefaultFoodOptions() {
    return [
        {
            id: 'temp',
            name: 'Nhiệt độ / Kiểu dùng',
            type: 'single',
            required: true,
            choices: [
                { name: 'Đá', add: 0 },
                { name: 'Nóng', add: 0 }
            ]
        },
        {
            id: 'extra',
            name: 'Tùy chọn thêm',
            type: 'multiple',
            required: false,
            choices: [
                { name: 'Thêm shot cà phê', add: 12000 },
                { name: 'Ít ngọt', add: 0 }
            ]
        }
    ];
}

function createBanhMiOptions() {
    return [
        {
            id: 'spice',
            name: 'Độ cay',
            type: 'single',
            required: true,
            choices: [
                { name: 'Không ớt', add: 0 },
                { name: 'Cay vừa', add: 0 },
                { name: 'Cay nhiều', add: 0 }
            ]
        },
        {
            id: 'topping',
            name: 'Thêm nhân',
            type: 'multiple',
            required: false,
            choices: [
                { name: 'Thêm pate', add: 8000 },
                { name: 'Thêm trứng ốp la', add: 10000 },
                { name: 'Thêm chả lụa', add: 12000 }
            ]
        }
    ];
}

function createCraftBeerOptions() {
    return [
        {
            id: 'size',
            name: 'Dung tích',
            type: 'single',
            required: true,
            choices: [
                { name: 'Lon / Ly 330ml', add: 0 },
                { name: 'Pint 500ml', add: 25000 }
            ]
        },
        {
            id: 'serve',
            name: 'Cách rót',
            type: 'single',
            required: true,
            choices: [
                { name: 'Ướp lạnh uống trực tiếp', add: 0 },
                { name: 'Kèm ly đá riêng', add: 0 }
            ]
        }
    ];
}

const defaultMenuItems = [
    {
        id: 1,
        category: 'coffee',
        name: "Cà Phê Đen Đá / Nóng",
        desc: "Cà phê rang xay đậm vị, hậu ngọt nhẹ, đánh thức buổi sáng.",
        price: 25000,
        img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80",
        options: createDefaultFoodOptions()
    },
    {
        id: 2,
        category: 'coffee',
        name: "Cà Phê Sữa Đá",
        desc: "Cà phê phin truyền thống hòa quyện sữa đặc béo thơm.",
        price: 30000,
        img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
        options: createDefaultFoodOptions()
    },
    {
        id: 3,
        category: 'coffee',
        name: "Bạc Xỉu",
        desc: "Nhiều sữa hơn cà phê, vị dịu nhẹ, dễ uống.",
        price: 32000,
        img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
        options: createDefaultFoodOptions()
    },
    {
        id: 4,
        category: 'coffee',
        name: "Americano",
        desc: "Espresso chiết xuất chuẩn áp lực pha cùng nước nóng hoặc đá.",
        price: 38000,
        img: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&q=80",
        options: createDefaultFoodOptions()
    },
    {
        id: 5,
        category: 'banhmi',
        name: "Bánh Mì Thập Cẩm Genie",
        desc: "Vỏ giòn rụm với pate gan, chả lụa, thịt nguội, đồ chua, rau ngò và nước sốt nhà làm.",
        price: 35000,
        img: "https://images.unsplash.com/photo-1600454309261-3dc9b7597637?w=400&q=80",
        options: createBanhMiOptions()
    },
    {
        id: 6,
        category: 'banhmi',
        name: "Bánh Mì Xíu Mại Trứng Ốp La",
        desc: "Xíu mại sốt cà đậm đà kèm trứng lòng đào, dưa leo và hành ngò.",
        price: 38000,
        img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&q=80",
        options: createBanhMiOptions()
    },
    {
        id: 7,
        category: 'banhmi',
        name: "Bánh Mì Gà Xé Bơ Tỏi",
        desc: "Thịt gà xé tơi thấm sốt bơ tỏi thơm lừng, giòn ngon.",
        price: 36000,
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80",
        options: createBanhMiOptions()
    },
    {
        id: 8,
        category: 'craftbeer',
        name: "West Coast IPA",
        desc: "Bia thủ công hương cam bưởi và thông rõ nét, vị đắng cân bằng, hậu khô sạch.",
        price: 68000,
        img: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&q=80",
        options: createCraftBeerOptions()
    },
    {
        id: 9,
        category: 'craftbeer',
        name: "Hazy Pale Ale",
        desc: "Bia thủ công mượt mà, thơm trái cây nhiệt đới, độ đắng êm.",
        price: 65000,
        img: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80",
        options: createCraftBeerOptions()
    },
    {
        id: 10,
        category: 'craftbeer',
        name: "Jasmine Wheat Beer",
        desc: "Bia lúa mì ủ hoa lài thanh mát, nhẹ nhàng, dễ thưởng thức.",
        price: 62000,
        img: "https://images.unsplash.com/photo-1566633806327-68e152aaf26d?w=400&q=80",
        options: createCraftBeerOptions()
    }
];

const orderStatuses = ["Đơn mới", "Đang thực hiện", "Hoàn thành", "Đã hủy"];
const PREP_COUNTDOWN_MS = 15 * 60 * 1000; // 15 phút
const CANCEL_WINDOW_MS = 2 * 60 * 1000; // 2 phút kể từ khi đặt đơn

function normalizeOrderStatus(status) {
    if (orderStatuses.includes(status)) return status;
    if (status === "Đang chuẩn bị" || status === "Đang giao") return "Đang thực hiện";
    if (status === "Hủy" || status === "Hủy đơn") return "Đã hủy";
    return "Đơn mới";
}

function getStatusButtonClass(status, isActive) {
    if (!isActive) return "bg-white text-gray-600 border-gray-200 hover:bg-gray-50";
    if (status === "Đơn mới") return "bg-orange-500 text-white border-orange-500 shadow-sm";
    if (status === "Đang thực hiện") return "bg-amber-500 text-white border-amber-500 shadow-sm";
    if (status === "Đã hủy") return "bg-red-600 text-white border-red-600 shadow-sm";
    return "bg-green-600 text-white border-green-600 shadow-sm";
}

function normalizeMenuItem(item) {
    return {
        ...item,
        options: Array.isArray(item.options) ? item.options : createDefaultFoodOptions()
    };
}

let storeInfo = { ...defaultStoreInfo };
let storeCategories = [...defaultCategories];
let menuItems = defaultMenuItems.map(normalizeMenuItem);
let orders = [];
let cart = JSON.parse(localStorage.getItem('single_store_cart')) || [];

// Lịch sử đơn lưu trên máy khách
const MY_ORDERS_STORAGE_KEY = 'single_store_my_orders';
let myOrders = JSON.parse(localStorage.getItem(MY_ORDERS_STORAGE_KEY)) || [];

// Tính khoảng cách & phí ship
let computedDistanceKm = null;
let computedShippingFee = null;
const geocodeCache = {};

// Bảo mật Admin
const DEFAULT_ADMIN_PASS_HASH = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9"; // sha256('admin123')
let adminPasswordHash = localStorage.getItem('admin_pass_hash') || DEFAULT_ADMIN_PASS_HASH;
let isAdminAuthenticated = sessionStorage.getItem('admin_auth_ok') === '1';

let currentCategory = 'all';
let searchQuery = '';
let activeModalItem = null;
let modalQty = 1;
let toastTimer = null;
let fulfillmentMode = 'delivery';

let ordersInitialized = false;
let knownOrderIds = new Set();
let knownOrderStatuses = {};
let adminToastTimer = null;
let countdownTimerId = null;

// Bộ lọc đơn hàng Admin
let adminOrderTimeFilter = 'all';
let adminOrderStatusFilter = 'all';
let adminCustomDateFrom = '';
let adminCustomDateTo = '';

const formatVND = (num) => Number(num || 0).toLocaleString('vi-VN') + 'đ';
const roundToNearestThousand = (amount) => Math.round(Number(amount || 0) / 1000) * 1000;

function escapeAttr(val) {
    return String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

async function hashPassword(plain) {
    const encoder = new TextEncoder();
    const data = encoder.encode(String(plain));
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function getCategoryName(catId) {
    const found = storeCategories.find(c => c.id === catId);
    return found ? found.name : catId;
}

function getActiveDeliveryFee() {
    if (fulfillmentMode === 'pickup') return 0;
    if (computedShippingFee !== null) return computedShippingFee;
    return roundToNearestThousand(storeInfo.deliveryFee || 0);
}

// ==================== TÍNH KHOẢNG CÁCH & PHÍ SHIP (LÀM TRÒN HÀNG NGHÌN) ====================
function haversineDistanceKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => deg * (Math.PI / 180);
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

let addressSuggestTimer = null;
let addressBlurTimer = null;
let currentAddressSuggestions = [];
let activeSuggestionIndex = -1;
let googleMapsScriptLoadedKey = '';
let googleAutocompleteService = null;
let googleDistanceService = null;
let lastCalculatedAddress = '';

function ensureGoogleMapsLoaded(apiKey) {
    return new Promise((resolve) => {
        const key = (apiKey || '').trim();
        if (!key) return resolve(false);
        if (window.google && window.google.maps && window.google.maps.places) {
            if (!googleAutocompleteService) {
                googleAutocompleteService = new window.google.maps.places.AutocompleteService();
            }
            if (!googleDistanceService) {
                googleDistanceService = new window.google.maps.DistanceMatrixService();
            }
            return resolve(true);
        }
        if (googleMapsScriptLoadedKey === key) {
            const checkInterval = setInterval(() => {
                if (window.google && window.google.maps && window.google.maps.places) {
                    clearInterval(checkInterval);
                    googleAutocompleteService = new window.google.maps.places.AutocompleteService();
                    googleDistanceService = new window.google.maps.DistanceMatrixService();
                    resolve(true);
                }
            }, 150);
            setTimeout(() => { clearInterval(checkInterval); resolve(false); }, 4000);
            return;
        }
        googleMapsScriptLoadedKey = key;
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key)}&libraries=places&language=vi&region=VN`;
        script.async = true;
        script.defer = true;
        script.onload = () => {
            if (window.google && window.google.maps && window.google.maps.places) {
                googleAutocompleteService = new window.google.maps.places.AutocompleteService();
                googleDistanceService = new window.google.maps.DistanceMatrixService();
                resolve(true);
            } else {
                resolve(false);
            }
        };
        script.onerror = () => resolve(false);
        document.head.appendChild(script);
    });
}

function fetchGooglePredictions(query) {
    return new Promise((resolve) => {
        if (!googleAutocompleteService) return resolve([]);
        googleAutocompleteService.getPlacePredictions(
            {
                input: query,
                componentRestrictions: { country: 'vn' },
                language: 'vi'
            },
            (predictions, status) => {
                if (status === window.google.maps.places.PlacesServiceStatus.OK && Array.isArray(predictions)) {
                    resolve(predictions.slice(0, 5).map(p => ({
                        label: p.description,
                        source: 'google',
                        placeId: p.place_id
                    })));
                } else {
                    resolve([]);
                }
            }
        );
    });
}

async function fetchFallbackSuggestions(query) {
    const q = encodeURIComponent(`${query}, TP.HCM, Việt Nam`);
    try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${q}&limit=5`);
        if (res.ok) {
            const data = await res.json();
            const feats = Array.isArray(data.features) ? data.features : [];
            const mapped = feats.map(f => {
                const p = f.properties || {};
                const parts = [p.name, p.street, p.housenumber, p.district, p.city || p.state].filter(Boolean);
                const label = parts.join(', ');
                const coords = f.geometry?.coordinates;
                return label ? {
                    label,
                    source: 'map',
                    coords: coords ? { lat: coords[1], lon: coords[0] } : null
                } : null;
            }).filter(Boolean);
            if (mapped.length) return mapped;
        }
    } catch (e) {}

    const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=vn&q=${encodeURIComponent(query)}`;
    const nomRes = await fetch(nomUrl, { headers: { 'Accept-Language': 'vi' } });
    if (!nomRes.ok) return [];
    const nomData = await nomRes.json();
    return (Array.isArray(nomData) ? nomData : []).map(item => ({
        label: item.display_name,
        source: 'map',
        coords: { lat: Number(item.lat), lon: Number(item.lon) }
    }));
}

function renderAddressSuggestions() {
    const box = document.getElementById('address-suggestions');
    if (!box) return;
    if (!currentAddressSuggestions.length) {
        box.classList.add('hidden');
        box.innerHTML = '';
        return;
    }
    box.innerHTML = currentAddressSuggestions.map((s, idx) => `
        <button type="button"
            onmousedown="selectAddressSuggestion(${idx})"
            class="w-full text-left px-3 py-2 hover:bg-orange-50 flex items-start gap-2 transition ${idx === activeSuggestionIndex ? 'bg-orange-50' : ''}">
            <i class="fa-solid fa-location-dot text-orange-500 mt-0.5 flex-shrink-0"></i>
            <span class="text-gray-800 leading-snug">${escapeAttr(s.label)}</span>
        </button>
    `).join('');
    box.classList.remove('hidden');
}

function handleAddressInput(value) {
    const trimmed = (value || '').trim();
    computedDistanceKm = null;
    computedShippingFee = null;
    lastCalculatedAddress = '';
    activeSuggestionIndex = -1;
    updateCartUI();

    clearTimeout(addressSuggestTimer);
    if (trimmed.length < 3) {
        currentAddressSuggestions = [];
        renderAddressSuggestions();
        return;
    }

    addressSuggestTimer = setTimeout(async () => {
        const hasGoogle = await ensureGoogleMapsLoaded(storeInfo.googleMapsApiKey);
        let suggestions = [];
        if (hasGoogle) {
            suggestions = await fetchGooglePredictions(trimmed);
        }
        if (!suggestions.length) {
            suggestions = await fetchFallbackSuggestions(trimmed);
        }
        currentAddressSuggestions = suggestions;
        renderAddressSuggestions();
    }, 280);
}

function selectAddressSuggestion(idx) {
    const chosen = currentAddressSuggestions[idx];
    if (!chosen) return;
    const input = document.getElementById('customer-address');
    if (input) input.value = chosen.label;
    currentAddressSuggestions = [];
    activeSuggestionIndex = -1;
    renderAddressSuggestions();
    calculateShippingByAddress(chosen.coords || null);
}

function handleAddressKeydown(e) {
    const box = document.getElementById('address-suggestions');
    if (!box || box.classList.contains('hidden') || !currentAddressSuggestions.length) {
        if (e.key === 'Enter') {
            calculateShippingByAddress();
        }
        return;
    }
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex + 1) % currentAddressSuggestions.length;
        renderAddressSuggestions();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        activeSuggestionIndex = (activeSuggestionIndex - 1 + currentAddressSuggestions.length) % currentAddressSuggestions.length;
        renderAddressSuggestions();
    } else if (e.key === 'Enter' && activeSuggestionIndex >= 0) {
        e.preventDefault();
        selectAddressSuggestion(activeSuggestionIndex);
    } else if (e.key === 'Escape') {
        currentAddressSuggestions = [];
        renderAddressSuggestions();
    }
}

function handleAddressBlur() {
    clearTimeout(addressBlurTimer);
    addressBlurTimer = setTimeout(() => {
        currentAddressSuggestions = [];
        renderAddressSuggestions();
        const addr = (document.getElementById('customer-address')?.value || '').trim();
        if (addr.length >= 4 && addr !== lastCalculatedAddress) {
            calculateShippingByAddress();
        }
    }, 180);
}

async function geocodeAddress(address) {
    const key = address.trim().toLowerCase();
    if (geocodeCache[key]) return geocodeCache[key];

    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=vn&q=${encodeURIComponent(address)}`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'vi' } });
    if (!res.ok) throw new Error('Không thể tra cứu địa chỉ.');
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;

    const coords = { lat: Number(data[0].lat), lon: Number(data[0].lon) };
    geocodeCache[key] = coords;
    return coords;
}

function queryGoogleDistanceKm(originAddr, destAddr) {
    return new Promise((resolve) => {
        if (!googleDistanceService) return resolve(null);
        googleDistanceService.getDistanceMatrix(
            {
                origins: [originAddr],
                destinations: [destAddr],
                travelMode: window.google.maps.TravelMode.DRIVING,
                unitSystem: window.google.maps.UnitSystem.METRIC
            },
            (response, status) => {
                if (status === 'OK') {
                    const elem = response?.rows?.[0]?.elements?.[0];
                    if (elem && elem.status === 'OK' && elem.distance?.value) {
                        resolve(Number((elem.distance.value / 1000).toFixed(1)));
                        return;
                    }
                }
                resolve(null);
            }
        );
    });
}

async function calculateShippingByAddress(precomputedCustomerCoords = null) {
    const addrInput = document.getElementById('customer-address');
    const infoEl = document.getElementById('shipping-distance-info');
    const customerAddr = (addrInput?.value || '').trim();
    const storeAddr = (storeInfo.address || '').trim();

    if (!customerAddr || fulfillmentMode === 'pickup') return;

    lastCalculatedAddress = customerAddr;
    if (infoEl) {
        infoEl.classList.remove('hidden');
        infoEl.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-1 text-orange-500"></i> Đang tự động tính khoảng cách & phí ship...`;
    }

    try {
        let rawKm = null;
        const hasGoogle = await ensureGoogleMapsLoaded(storeInfo.googleMapsApiKey);
        if (hasGoogle) {
            rawKm = await queryGoogleDistanceKm(`${storeAddr}, TP.HCM`, customerAddr);
        }

        if (rawKm === null) {
            const [storeCoords, customerCoords] = await Promise.all([
                geocodeAddress(`${storeAddr}, TP.HCM, Việt Nam`),
                precomputedCustomerCoords ? Promise.resolve(precomputedCustomerCoords) : geocodeAddress(customerAddr)
            ]);
            if (storeCoords && customerCoords) {
                rawKm = haversineDistanceKm(storeCoords.lat, storeCoords.lon, customerCoords.lat, customerCoords.lon);
            }
        }

        if (rawKm === null) {
            computedDistanceKm = null;
            computedShippingFee = roundToNearestThousand(storeInfo.deliveryFee || 0);
            if (infoEl) {
                infoEl.innerHTML = `<span class="text-amber-700">Chưa định vị được chi tiết địa chỉ. Áp dụng phí cơ bản: <strong>${formatVND(computedShippingFee)}</strong>.</span>`;
            }
        } else {
            computedDistanceKm = Math.max(0.1, Number(rawKm.toFixed(1)));
            const baseFee = Number(storeInfo.deliveryFee || 0);
            const perKm = Number(storeInfo.feePerKm || 5000);
            computedShippingFee = roundToNearestThousand(baseFee + computedDistanceKm * perKm);
            if (infoEl) {
                infoEl.innerHTML = `Khoảng cách: <strong>${computedDistanceKm} km</strong> • Phí ship (làm tròn hàng ngàn): <strong class="text-orange-600">${formatVND(computedShippingFee)}</strong>`;
            }
        }
    } catch (e) {
        computedDistanceKm = null;
        computedShippingFee = roundToNearestThousand(storeInfo.deliveryFee || 0);
        if (infoEl) {
            infoEl.innerHTML = `<span class="text-amber-700">Tạm áp dụng phí giao cơ bản: <strong>${formatVND(computedShippingFee)}</strong>.</span>`;
        }
    } finally {
        updateCartUI();
    }
}

// ==================== NÉN HÌNH ẢNH <= 300KB & KÉO THẢ (ADMIN) ====================
function compressImageToLimit(file, maxBytes = 300 * 1024) {
    return new Promise((resolve, reject) => {
        if (!file || !file.type.startsWith('image/')) {
            return reject(new Error('Vui lòng chọn tệp hình ảnh hợp lệ.'));
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Không thể đọc tệp ảnh.'));
        reader.onload = (ev) => {
            const img = new Image();
            img.onerror = () => reject(new Error('Không thể tải hình ảnh.'));
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;
                const maxDim = 1280;
                if (width > maxDim || height > maxDim) {
                    const ratio = Math.min(maxDim / width, maxDim / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                const ctx = canvas.getContext('2d');
                let quality = 0.85;
                let dataUrl = '';

                const estimateBytes = (url) => {
                    const base64Len = (url.split(',')[1] || '').length;
                    return Math.ceil((base64Len * 3) / 4);
                };

                for (let attempt = 0; attempt < 12; attempt++) {
                    canvas.width = width;
                    canvas.height = height;
                    ctx.clearRect(0, 0, width, height);
                    ctx.drawImage(img, 0, 0, width, height);
                    dataUrl = canvas.toDataURL('image/jpeg', quality);
                    if (estimateBytes(dataUrl) <= maxBytes) break;

                    if (quality > 0.35) {
                        quality -= 0.1;
                    } else {
                        width = Math.max(240, Math.round(width * 0.8));
                        height = Math.max(240, Math.round(height * 0.8));
                    }
                }
                resolve({ dataUrl, sizeBytes: estimateBytes(dataUrl) });
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    });
}

function updateImagePreview(kind) {
    const inputId = kind === 'cover' ? 'store-input-cover' : 'item-img';
    const previewId = kind === 'cover' ? 'cover-img-preview' : 'item-img-preview';
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (!input || !preview) return;

    const val = input.value.trim();
    if (val) {
        preview.src = val;
        preview.classList.remove('hidden');
    } else {
        preview.classList.add('hidden');
    }
}

function bindImageDropzone(kind) {
    const dropzone = document.getElementById(kind === 'cover' ? 'cover-dropzone' : 'item-dropzone');
    const fileInput = document.getElementById(kind === 'cover' ? 'cover-img-file' : 'item-img-file');
    const urlInput = document.getElementById(kind === 'cover' ? 'store-input-cover' : 'item-img');
    const statusEl = document.getElementById(kind === 'cover' ? 'cover-img-status' : 'item-img-status');
    if (!dropzone || !fileInput || !urlInput) return;

    const handleFile = async (file) => {
        if (!file) return;
        statusEl.classList.remove('hidden');
        statusEl.innerText = 'Đang nén ảnh xuống dưới 300KB...';
        try {
            const { dataUrl, sizeBytes } = await compressImageToLimit(file, 300 * 1024);
            urlInput.value = dataUrl;
            updateImagePreview(kind);
            statusEl.innerText = `Đã nén xong: ${(sizeBytes / 1024).toFixed(1)} KB (gốc: ${(file.size / 1024).toFixed(1)} KB)`;
        } catch (err) {
            statusEl.innerText = err.message;
        }
    };

    dropzone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

    ['dragenter', 'dragover'].forEach(evtName => {
        dropzone.addEventListener(evtName, (e) => {
            e.preventDefault();
            dropzone.classList.add('drag-over');
        });
    });
    ['dragleave', 'drop'].forEach(evtName => {
        dropzone.addEventListener(evtName, (e) => {
            e.preventDefault();
            dropzone.classList.remove('drag-over');
        });
    });
    dropzone.addEventListener('drop', (e) => {
        const file = e.dataTransfer?.files?.[0];
        handleFile(file);
    });
}

function setFulfillmentMode(mode) {
    fulfillmentMode = mode === 'pickup' ? 'pickup' : 'delivery';
    const deliveryBtn = document.getElementById('mode-delivery-btn');
    const pickupBtn = document.getElementById('mode-pickup-btn');
    const addressWrap = document.getElementById('delivery-address-wrap');
    const pickupNote = document.getElementById('pickup-address-note');
    const pickupAddr = document.getElementById('pickup-store-address');

    const activeCls = ['bg-orange-500', 'text-white', 'border-orange-500'];
    const inactiveCls = ['bg-white', 'text-gray-700', 'border-gray-200', 'hover:border-orange-500'];

    if (deliveryBtn && pickupBtn) {
        if (fulfillmentMode === 'delivery') {
            deliveryBtn.classList.remove(...inactiveCls); deliveryBtn.classList.add(...activeCls);
            pickupBtn.classList.remove(...activeCls); pickupBtn.classList.add(...inactiveCls);
        } else {
            pickupBtn.classList.remove(...inactiveCls); pickupBtn.classList.add(...activeCls);
            deliveryBtn.classList.remove(...activeCls); deliveryBtn.classList.add(...inactiveCls);
        }
    }
    if (addressWrap) addressWrap.classList.toggle('hidden', fulfillmentMode === 'pickup');
    if (pickupNote) {
        pickupNote.classList.toggle('hidden', fulfillmentMode !== 'pickup');
        if (pickupAddr) pickupAddr.innerText = storeInfo.address || '';
    }
    updateCartUI();
}

function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    document.getElementById('toast-text').innerText = message;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2000);
}

// ==================== BỘ ĐẾM NGƯỢC 15 PHÚT & LỊCH SỬ ĐƠN KHÁCH ====================
function formatCountdownText(remainingMs) {
    if (remainingMs <= 0) return '00:00 (Đã hết 15 phút)';
    const totalSec = Math.floor(remainingMs / 1000);
    const min = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const sec = String(totalSec % 60).padStart(2, '0');
    return `${min}:${sec}`;
}

function updateOrderCountdowns() {
    document.querySelectorAll('[data-countdown-end]').forEach(el => {
        const endTs = Number(el.getAttribute('data-countdown-end') || 0);
        if (!endTs) return;
        const remaining = endTs - Date.now();
        el.innerText = formatCountdownText(remaining);
        if (remaining <= 0) {
            el.classList.remove('text-amber-700');
            el.classList.add('text-red-600');
        }
    });

    // Cập nhật bộ đếm thời gian hủy đơn (2 phút) trên đơn của khách
    document.querySelectorAll('[data-cancel-end]').forEach(el => {
        const endTs = Number(el.getAttribute('data-cancel-end') || 0);
        const orderId = el.getAttribute('data-cancel-order-id');
        if (!endTs) return;
        const remaining = endTs - Date.now();
        if (remaining <= 0) {
            const wrap = document.getElementById(`cancel-wrap-${orderId}`);
            if (wrap) wrap.remove();
        } else {
            const totalSec = Math.ceil(remaining / 1000);
            const min = String(Math.floor(totalSec / 60)).padStart(2, '0');
            const sec = String(totalSec % 60).padStart(2, '0');
            el.innerText = `${min}:${sec}`;
        }
    });
}

function canCustomerCancelOrder(order) {
    if (!order) return false;
    const status = normalizeOrderStatus(order.status);
    if (status === 'Hoàn thành' || status === 'Đã hủy') return false;
    const createdTs = Number(order.createdAtTs || 0);
    if (!createdTs) return false;
    return (Date.now() - createdTs) < CANCEL_WINDOW_MS;
}

function cancelCustomerOrder(orderId) {
    const live = orders.find(o => o.id === orderId);
    const saved = myOrders.find(o => o.id === orderId);
    const order = live || saved;
    if (!order) return;

    if (!canCustomerCancelOrder(order)) {
        alert('Đơn hàng đã quá 2 phút hoặc đã hoàn thành nên không thể hủy.');
        renderMyOrdersModal();
        return;
    }

    if (!confirm(`Bạn có chắc muốn hủy đơn #${orderId}?`)) return;

    const updates = {
        status: 'Đã hủy',
        cancelledAtTs: Date.now(),
        cancelledBy: 'customer'
    };

    if (serverConnected && db) {
        db.ref(`store/orders/${orderId}`).update(updates);
    } else {
        const oIdx = orders.findIndex(o => o.id === orderId);
        if (oIdx !== -1) {
            orders[oIdx] = { ...orders[oIdx], ...updates };
            localStorage.setItem('store_orders', JSON.stringify(orders));
            if (isAdminAuthenticated) renderAdminOrders();
        }
    }

    myOrders = myOrders.map(o => o.id === orderId ? { ...o, ...updates } : o);
    saveMyOrders();
    renderMyOrdersModal();
    showToast(`Đã hủy đơn #${orderId}`);
}

function startCountdownTicker() {
    if (countdownTimerId) clearInterval(countdownTimerId);
    countdownTimerId = setInterval(updateOrderCountdowns, 1000);
}

function saveMyOrders() {
    localStorage.setItem(MY_ORDERS_STORAGE_KEY, JSON.stringify(myOrders));
    updateMyOrdersBadge();
}

function updateMyOrdersBadge() {
    const badge = document.getElementById('my-orders-badge');
    if (badge) badge.innerText = myOrders.length;
}

function getOrderStatusBadgeClass(status) {
    const s = normalizeOrderStatus(status);
    if (s === 'Hoàn thành') return 'bg-green-100 text-green-700 border-green-200';
    if (s === 'Đang thực hiện') return 'bg-amber-100 text-amber-700 border-amber-200';
    if (s === 'Đã hủy') return 'bg-red-100 text-red-700 border-red-200';
    return 'bg-orange-100 text-orange-700 border-orange-200';
}

function renderMyOrdersModal() {
    const container = document.getElementById('my-orders-list');
    if (!container) return;
    updateMyOrdersBadge();

    if (!myOrders.length) {
        container.innerHTML = `<div class="text-center py-10 text-gray-400 text-sm">Bạn chưa có đơn hàng nào trên thiết bị này.</div>`;
        return;
    }

    container.innerHTML = myOrders.map(saved => {
        const live = orders.find(o => o.id === saved.id);
        const order = live
            ? { ...saved, ...live, status: normalizeOrderStatus(live.status) }
            : { ...saved, status: normalizeOrderStatus(saved.status) };

        let countdownHtml = '';
        if (order.status === 'Đang thực hiện' && order.inProgressAtTs) {
            const endTs = Number(order.inProgressAtTs) + PREP_COUNTDOWN_MS;
            const remaining = endTs - Date.now();
            countdownHtml = `
                <div class="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 flex items-center justify-between text-xs">
                    <span class="text-amber-800 font-medium"><i class="fa-solid fa-stopwatch mr-1"></i> Thời gian dự kiến hoàn thành</span>
                    <span data-countdown-end="${endTs}" class="font-bold font-mono ${remaining <= 0 ? 'text-red-600' : 'text-amber-700'}">
                        ${formatCountdownText(remaining)}
                    </span>
                </div>
            `;
        }

        return `
            <div class="bg-white rounded-xl p-4 border shadow-sm space-y-2.5">
                <div class="flex items-center justify-between gap-2 border-b pb-2">
                    <div>
                        <span class="font-bold text-sm text-gray-900">#${escapeAttr(order.id)}</span>
                        <span class="text-xs text-gray-400 ml-1.5">${escapeAttr(order.createdAt || '')}</span>
                    </div>
                    <span class="text-xs font-semibold px-2.5 py-1 rounded-full border ${getOrderStatusBadgeClass(order.status)}">
                        ${escapeAttr(order.status)}
                    </span>
                </div>
                ${countdownHtml}
                <div class="text-xs text-gray-600 space-y-0.5">
                    <p><strong>${escapeAttr(order.customerName || '')}</strong> • ${escapeAttr(order.customerPhone || '')}</p>
                    <p>${escapeAttr(order.customerAddress || '')}${order.distanceKm ? ` (${order.distanceKm} km)` : ''}</p>
                </div>
                <div class="bg-gray-50 rounded-lg p-2.5 space-y-1 text-xs">
                    ${(order.items || []).map(i => `
                        <div class="flex justify-between items-start gap-2 py-1 border-b border-gray-200/70 last:border-b-0">
                            <div class="space-y-0.5 min-w-0">
                                <p class="font-medium text-gray-900"><strong>${i.qty}x</strong> ${escapeAttr(i.name)}</p>
                                ${formatCartItemOptions(i) ? `<p class="text-[11px] text-gray-500 pl-3 whitespace-pre-line">• ${escapeAttr(formatCartItemOptions(i)).replace(/,\s*/g, '\n• ')}</p>` : ''}
                                ${i.note ? `<p class="text-[11px] text-orange-600 italic pl-3">Ghi chú: ${escapeAttr(i.note)}</p>` : ''}
                            </div>
                            <span class="font-semibold whitespace-nowrap">${formatVND(i.unitPrice * i.qty)}</span>
                        </div>
                    `).join('')}
                    <div class="flex justify-between font-bold text-orange-600 pt-1.5 border-t">
                        <span>Tổng thanh toán</span>
                        <span>${formatVND(order.total)}</span>
                    </div>
                </div>
                ${canCustomerCancelOrder(order) ? `
                    <div id="cancel-wrap-${escapeAttr(order.id)}" class="flex items-center justify-between gap-2 pt-1">
                        <span class="text-[11px] text-gray-500">Có thể hủy trong: <strong data-cancel-end="${Number(order.createdAtTs) + CANCEL_WINDOW_MS}" data-cancel-order-id="${escapeAttr(order.id)}" class="font-mono text-red-600">--:--</strong></span>
                        <button type="button" onclick="cancelCustomerOrder('${escapeAttr(order.id)}')" class="text-xs font-semibold text-red-600 border border-red-200 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition">
                            <i class="fa-solid fa-ban mr-1"></i> Hủy đơn
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

function openMyOrdersModal() {
    renderMyOrdersModal();
    document.getElementById('my-orders-modal').classList.remove('hidden');
}

function closeMyOrdersModal() {
    document.getElementById('my-orders-modal').classList.add('hidden');
}

function clearMyOrdersHistory() {
    if (!confirm('Xóa lịch sử đơn hàng đã lưu trên máy này?')) return;
    myOrders = [];
    saveMyOrders();
    renderMyOrdersModal();
}

// ==================== ĐĂNG NHẬP & ĐỔI MẬT KHẨU ADMIN ====================
function syncAdminGateUI() {
    const loginScreen = document.getElementById('admin-login-screen');
    const dashboard = document.getElementById('admin-dashboard');
    if (!loginScreen || !dashboard) return;
    loginScreen.classList.toggle('hidden', isAdminAuthenticated);
    dashboard.classList.toggle('hidden', !isAdminAuthenticated);
}

async function handleAdminLogin(e) {
    e.preventDefault();
    const input = document.getElementById('admin-login-password');
    const errEl = document.getElementById('admin-login-error');
    const enteredHash = await hashPassword(input.value);

    if (enteredHash === adminPasswordHash) {
        isAdminAuthenticated = true;
        sessionStorage.setItem('admin_auth_ok', '1');
        errEl.classList.add('hidden');
        input.value = '';
        syncAdminGateUI();
        refreshAdminViews();
    } else {
        errEl.innerText = 'Mật khẩu không chính xác.';
        errEl.classList.remove('hidden');
    }
}

function logoutAdmin() {
    isAdminAuthenticated = false;
    sessionStorage.removeItem('admin_auth_ok');
    dismissAdminToast();
    syncAdminGateUI();
}

async function changeAdminPassword(e) {
    e.preventDefault();
    const curEl = document.getElementById('current-admin-password');
    const newEl = document.getElementById('new-admin-password');
    const confirmEl = document.getElementById('confirm-admin-password');

    const curHash = await hashPassword(curEl.value);
    if (curHash !== adminPasswordHash) {
        alert('Mật khẩu hiện tại không đúng.');
        return;
    }
    if (newEl.value.length < 6) {
        alert('Mật khẩu mới phải có ít nhất 6 ký tự.');
        return;
    }
    if (newEl.value !== confirmEl.value) {
        alert('Xác nhận mật khẩu mới không khớp.');
        return;
    }

    const newHash = await hashPassword(newEl.value);
    adminPasswordHash = newHash;
    localStorage.setItem('admin_pass_hash', newHash);
    if (serverConnected && db) {
        db.ref('store/adminAuth/passwordHash').set(newHash);
    }

    document.getElementById('admin-password-form').reset();
    showToast('Đã đổi mật khẩu Admin');
}

// ==================== ĐỒNG BỘ REALTIME VỚI SERVER ====================
function setPath(path, value) {
    if (!serverConnected || !db) return Promise.resolve();
    return db.ref(path).set(value);
}

function subscribeServerData() {
    if (!serverConnected || !db) {
        storeInfo = { ...defaultStoreInfo, ...(JSON.parse(localStorage.getItem('store_info')) || {}) };
        storeCategories = JSON.parse(localStorage.getItem('store_categories')) || defaultCategories;
        menuItems = (JSON.parse(localStorage.getItem('menu_items')) || defaultMenuItems).map(normalizeMenuItem);
        orders = (JSON.parse(localStorage.getItem('store_orders')) || []).map(o => ({ ...o, status: normalizeOrderStatus(o.status) }));
        knownOrderIds = new Set(orders.map(o => o.id));
        ordersInitialized = true;
        refreshAllViews();
        return;
    }

    db.ref('store').once('value').then((snap) => {
        const val = snap.val() || {};
        if (!val.info) db.ref('store/info').set(defaultStoreInfo);
        if (!val.categories) db.ref('store/categories').set(defaultCategories);
        if (!val.menu) db.ref('store/menu').set(defaultMenuItems);
        if (!val.adminAuth || !val.adminAuth.passwordHash) {
            db.ref('store/adminAuth/passwordHash').set(adminPasswordHash);
        }
    });

    db.ref('store/adminAuth/passwordHash').on('value', (snap) => {
        if (snap.exists() && typeof snap.val() === 'string') {
            adminPasswordHash = snap.val();
            localStorage.setItem('admin_pass_hash', adminPasswordHash);
        }
    });

    db.ref('store/info').on('value', (snap) => {
        if (snap.exists()) {
            storeInfo = { ...defaultStoreInfo, ...snap.val() };
            renderStoreInfo();
            setFulfillmentMode(fulfillmentMode);
            syncAutoAcceptToggleUI();
            if (window.location.hash === '#admin' && isAdminAuthenticated) fillStoreForm();
        }
    });

    db.ref('store/categories').on('value', (snap) => {
        if (snap.exists()) {
            const raw = snap.val();
            storeCategories = Array.isArray(raw) ? raw : Object.values(raw);
            if (currentCategory !== 'all' && !storeCategories.some(c => c.id === currentCategory)) {
                currentCategory = 'all';
            }
            renderCategories();
            if (isAdminAuthenticated) {
                populateMenuCategorySelect();
                renderAdminCategories();
                renderAdminMenuTable();
            }
        }
    });

    db.ref('store/menu').on('value', (snap) => {
        if (snap.exists()) {
            const raw = snap.val();
            const arr = Array.isArray(raw) ? raw : Object.values(raw);
            menuItems = arr.filter(Boolean).map(normalizeMenuItem);
            renderMenu();
            if (isAdminAuthenticated) {
                renderAdminMenuTable();
                renderAdminCategories();
            }
        }
    });

    db.ref('store/orders').on('value', (snap) => {
        const raw = snap.val() || {};
        const list = Object.values(raw)
            .filter(Boolean)
            .map(o => ({ ...o, status: normalizeOrderStatus(o.status) }))
            .sort((a, b) => (b.createdAtTs || 0) - (a.createdAtTs || 0));

        if (ordersInitialized && window.location.hash === '#admin' && isAdminAuthenticated) {
            const newlyArrived = list.filter(o => !knownOrderIds.has(o.id));
            const newlyCancelled = list.filter(o =>
                knownOrderIds.has(o.id) &&
                knownOrderStatuses[o.id] !== 'Đã hủy' &&
                o.status === 'Đã hủy' &&
                o.cancelledBy === 'customer'
            );
            if (newlyCancelled.length > 0) {
                showAdminOrderCancelledAlert(newlyCancelled);
            } else if (newlyArrived.length > 0) {
                showAdminNewOrderAlert(newlyArrived);
            }
        }

        orders = list;
        knownOrderIds = new Set(list.map(o => o.id));
        knownOrderStatuses = {};
        list.forEach(o => { knownOrderStatuses[o.id] = o.status; });
        ordersInitialized = true;
        if (isAdminAuthenticated) renderAdminOrders();

        const myModal = document.getElementById('my-orders-modal');
        if (myModal && !myModal.classList.contains('hidden')) {
            renderMyOrdersModal();
        }
    });
}

function refreshAdminViews() {
    syncAutoAcceptToggleUI();
    renderAdminOrders();
    renderAdminCategories();
    populateMenuCategorySelect();
    renderAdminMenuTable();
    renderOptionGroupsEditor(createDefaultFoodOptions());
    fillStoreForm();
}

function refreshAllViews() {
    renderStoreInfo();
    renderCategories();
    renderMenu();
    setFulfillmentMode(fulfillmentMode);
    updateMyOrdersBadge();
    if (isAdminAuthenticated) refreshAdminViews();
}

// ==================== THÔNG BÁO ĐƠN MỚI & HỦY ĐƠN (ADMIN) ====================
function playToneSequence(notes, volume = 0.85, wave = 'triangle') {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        notes.forEach(({ freq, start, dur }) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = wave;
            osc.frequency.setValueAtTime(freq, now + start);
            gain.gain.setValueAtTime(volume, now + start);
            gain.gain.setValueAtTime(volume, now + start + Math.max(0.05, dur - 0.12));
            gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + start);
            osc.stop(now + start + dur);
        });
    } catch (e) {}
}

// Âm báo đơn mới: TO & DÀI (~2.8 giây)
function playNewOrderSound() {
    playToneSequence([
        { freq: 880, start: 0.0, dur: 0.35 },
        { freq: 1174.66, start: 0.25, dur: 0.45 },
        { freq: 1318.5, start: 0.55, dur: 0.5 },
        { freq: 880, start: 1.2, dur: 0.35 },
        { freq: 1174.66, start: 1.45, dur: 0.45 },
        { freq: 1318.5, start: 1.75, dur: 0.9 }
    ], 0.9, 'triangle');
}

// Âm báo khách hủy đơn: TO, DÀI, tần số trầm cảnh báo (~2.8 giây)
function playCancelOrderSound() {
    playToneSequence([
        { freq: 523.25, start: 0.0, dur: 0.4 },
        { freq: 392.0, start: 0.35, dur: 0.45 },
        { freq: 523.25, start: 0.95, dur: 0.4 },
        { freq: 392.0, start: 1.3, dur: 0.45 },
        { freq: 329.63, start: 1.85, dur: 0.9 }
    ], 0.95, 'sawtooth');
}

function showAdminNewOrderAlert(newOrders) {
    const latest = newOrders[0];
    const toast = document.getElementById('admin-new-order-toast');
    const title = document.getElementById('admin-toast-title');
    const icon = document.getElementById('admin-toast-icon');
    const detail = document.getElementById('admin-toast-detail');
    if (toast && detail) {
        toast.classList.remove('bg-red-600');
        toast.classList.add('bg-green-600');
        if (title) title.innerText = 'Có đơn hàng mới!';
        if (icon) icon.className = 'fa-solid fa-bell';
        detail.innerText = newOrders.length === 1
            ? `Đơn #${latest.id} - ${latest.customerName} (${formatVND(latest.total)})`
            : `Vừa nhận thêm ${newOrders.length} đơn hàng mới!`;
        toast.classList.remove('hidden');
        clearTimeout(adminToastTimer);
        adminToastTimer = setTimeout(dismissAdminToast, 10000);
    }
    document.title = `(${newOrders.length}) ĐƠN MỚI! - Quản trị quán`;
    playNewOrderSound();
}

function showAdminOrderCancelledAlert(cancelledOrders) {
    const latest = cancelledOrders[0];
    const toast = document.getElementById('admin-new-order-toast');
    const title = document.getElementById('admin-toast-title');
    const icon = document.getElementById('admin-toast-icon');
    const detail = document.getElementById('admin-toast-detail');
    if (toast && detail) {
        toast.classList.remove('bg-green-600');
        toast.classList.add('bg-red-600');
        if (title) title.innerText = 'Khách vừa hủy đơn!';
        if (icon) icon.className = 'fa-solid fa-triangle-exclamation';
        detail.innerText = cancelledOrders.length === 1
            ? `Đơn #${latest.id} - ${latest.customerName} đã hủy đơn`
            : `Có ${cancelledOrders.length} đơn vừa bị khách hủy!`;
        toast.classList.remove('hidden');
        clearTimeout(adminToastTimer);
        adminToastTimer = setTimeout(dismissAdminToast, 12000);
    }
    document.title = `(${cancelledOrders.length}) HỦY ĐƠN! - Quản trị quán`;
    playCancelOrderSound();
}

function dismissAdminToast() {
    const toast = document.getElementById('admin-new-order-toast');
    if (toast) toast.classList.add('hidden');
    if (window.location.hash === '#admin') document.title = `Quản trị quán - ${storeInfo.name}`;
}

// Điều hướng bằng hash (#admin)
function handleRoute() {
    const isAdmin = window.location.hash === '#admin';
    document.getElementById('customer-view').classList.toggle('hidden', isAdmin);
    document.getElementById('admin-view').classList.toggle('hidden', !isAdmin);

    if (isAdmin) {
        closeCart();
        closeMyOrdersModal();
        dismissAdminToast();
        document.title = `Quản trị quán - ${storeInfo.name}`;
        syncAdminGateUI();
        if (isAdminAuthenticated) refreshAdminViews();
    } else {
        dismissAdminToast();
        renderStoreInfo();
        renderCategories();
        renderMenu();
        setFulfillmentMode(fulfillmentMode);
        updateMyOrdersBadge();
    }
}

window.addEventListener('hashchange', handleRoute);

// ==================== PHẦN KHÁCH HÀNG ====================
function renderStoreInfo() {
    document.getElementById('store-name-header').innerText = storeInfo.name;
    document.getElementById('store-name-footer').innerText = storeInfo.name;
    if (window.location.hash !== '#admin') {
        document.title = `${storeInfo.name} - Đặt món trực tuyến`;
    }
    document.getElementById('store-info').innerHTML = `
        <div class="h-44 sm:h-56 relative">
            <img src="${storeInfo.coverImg}" alt="${escapeAttr(storeInfo.name)}" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end p-5 sm:p-6">
                <div class="text-white">
                    <h1 class="text-2xl sm:text-3xl font-bold">${escapeAttr(storeInfo.name)}</h1>
                    <p class="text-sm text-gray-200 mt-1">${escapeAttr(storeInfo.tagline)}</p>
                </div>
            </div>
        </div>
        <div class="p-4 sm:px-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-gray-600">
            <span class="flex items-center gap-1.5"><i class="fa-solid fa-location-dot text-orange-500"></i> ${escapeAttr(storeInfo.address)}</span>
            <span class="flex items-center gap-1.5"><i class="fa-regular fa-clock text-orange-500"></i> Mở cửa: ${escapeAttr(storeInfo.hours)}</span>
            <span class="flex items-center gap-1.5"><i class="fa-solid fa-phone text-orange-500"></i> ${escapeAttr(storeInfo.phone)}</span>
        </div>
    `;
}

function renderCategories() {
    const container = document.getElementById('category-list');
    const allCats = [{ id: 'all', name: 'Tất cả' }, ...storeCategories];
    container.innerHTML = allCats.map(cat => `
        <button onclick="selectCategory('${escapeAttr(cat.id)}')" 
            class="px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition border
            ${currentCategory === cat.id ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-gray-700 border-gray-200 hover:border-orange-500'}">
            ${escapeAttr(cat.name)}
        </button>
    `).join('');
}

function selectCategory(id) {
    currentCategory = id;
    renderCategories();
    renderMenu();
}

function handleSearch(val) {
    searchQuery = val.toLowerCase();
    renderMenu();
}

function renderMenu() {
    const filtered = menuItems.filter(item => {
        const matchCat = currentCategory === 'all' || item.category === currentCategory;
        const matchSearch = item.name.toLowerCase().includes(searchQuery) ||
            (item.desc || '').toLowerCase().includes(searchQuery);
        return matchCat && matchSearch;
    });

    const grid = document.getElementById('menu-grid');
    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-gray-400">Không tìm thấy món ăn phù hợp.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(item => `
        <div onclick="openItemModal(${item.id})" class="menu-card bg-white p-4 rounded-2xl border border-gray-100 cursor-pointer flex gap-4 shadow-sm">
            <img src="${item.img || 'https://via.placeholder.com/150?text=Mon+An'}" alt="${escapeAttr(item.name)}" class="w-24 h-24 rounded-xl object-cover flex-shrink-0">
            <div class="flex-1 flex flex-col justify-between">
                <div>
                    <h3 class="font-bold text-gray-900">${escapeAttr(item.name)}</h3>
                    <p class="text-xs text-gray-500 line-clamp-2 mt-1">${escapeAttr(item.desc || '')}</p>
                </div>
                <div class="flex items-center justify-between mt-2">
                    <span class="font-bold text-orange-600">${formatVND(item.price)}</span>
                    <button class="w-7 h-7 bg-orange-500 text-white rounded-full flex items-center justify-center hover:bg-orange-600">
                        <i class="fa-solid fa-plus text-xs"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getItemOptionGroups(item) {
    return Array.isArray(item.options) ? item.options : [];
}

function openItemModal(itemId) {
    activeModalItem = normalizeMenuItem(menuItems.find(m => m.id === itemId) || {});
    if (!activeModalItem.id) return;
    modalQty = 1;

    document.getElementById('modal-item-img').src = activeModalItem.img || 'https://via.placeholder.com/400?text=Mon+An';
    document.getElementById('modal-item-name').innerText = activeModalItem.name;
    document.getElementById('modal-item-desc').innerText = activeModalItem.desc || '';
    document.getElementById('modal-item-base-price').innerText = formatVND(activeModalItem.price);
    document.getElementById('modal-note').value = '';
    document.getElementById('modal-qty').innerText = modalQty;

    const optionsContainer = document.getElementById('modal-sizes');
    const toppingsContainer = document.getElementById('modal-toppings');
    const groups = getItemOptionGroups(activeModalItem);

    if (groups.length === 0) {
        optionsContainer.innerHTML = `<p class="text-xs text-gray-400">Món này không có tùy chọn thêm.</p>`;
        toppingsContainer.innerHTML = '';
    } else {
        optionsContainer.innerHTML = groups.map((group, gIdx) => {
            const isSingle = group.type !== 'multiple';
            const inputType = isSingle ? 'radio' : 'checkbox';
            const badgeText = group.required ? '(Bắt buộc)' : '(Không bắt buộc)';
            const choicesHtml = (group.choices || []).map((choice, cIdx) => {
                const checkedAttr = isSingle && group.required && cIdx === 0 ? 'checked' : '';
                return `
                    <label class="flex items-center justify-between p-2.5 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <div class="flex items-center gap-2">
                            <input type="${inputType}" name="opt-group-${gIdx}" value="${cIdx}" ${checkedAttr} onchange="updateModalPrice()" class="accent-orange-500">
                            <span class="text-sm">${escapeAttr(choice.name)}</span>
                        </div>
                        <span class="text-sm text-gray-500">+${formatVND(choice.add)}</span>
                    </label>
                `;
            }).join('');
            return `<div class="mb-3 last:mb-0"><h4 class="font-semibold text-sm mb-2">${escapeAttr(group.name)} <span class="text-xs font-normal text-gray-400">${badgeText}</span></h4><div class="space-y-2">${choicesHtml}</div></div>`;
        }).join('');
        toppingsContainer.innerHTML = '';
    }

    updateModalPrice();
    document.getElementById('item-modal').classList.remove('hidden');
}

function closeItemModal() {
    document.getElementById('item-modal').classList.add('hidden');
}

function changeModalQty(delta) {
    modalQty = Math.max(1, modalQty + delta);
    document.getElementById('modal-qty').innerText = modalQty;
    updateModalPrice();
}

function collectSelectedOptions() {
    const groups = getItemOptionGroups(activeModalItem);
    const selectedLabels = [];
    let extraPrice = 0;
    groups.forEach((group, gIdx) => {
        const inputs = Array.from(document.querySelectorAll(`input[name="opt-group-${gIdx}"]:checked`));
        inputs.forEach(el => {
            const choice = (group.choices || [])[Number(el.value)];
            if (choice) {
                extraPrice += Number(choice.add || 0);
                selectedLabels.push(choice.name);
            }
        });
    });
    return { selectedLabels, extraPrice };
}

function updateModalPrice() {
    if (!activeModalItem) return;
    const { extraPrice } = collectSelectedOptions();
    document.getElementById('modal-total-price').innerText = formatVND((Number(activeModalItem.price || 0) + extraPrice) * modalQty);
}

function confirmAddToCart() {
    if (!activeModalItem) return;
    const groups = getItemOptionGroups(activeModalItem);
    for (let gIdx = 0; gIdx < groups.length; gIdx++) {
        const group = groups[gIdx];
        if (group.required && (group.choices || []).length > 0) {
            if (document.querySelectorAll(`input[name="opt-group-${gIdx}"]:checked`).length === 0) {
                alert(`Vui lòng chọn "${group.name}".`);
                return;
            }
        }
    }
    const { selectedLabels, extraPrice } = collectSelectedOptions();
    const note = document.getElementById('modal-note').value.trim();
    cart.push({
        cartId: Date.now(),
        itemId: activeModalItem.id,
        name: activeModalItem.name,
        optionsSummary: selectedLabels.join(', '),
        note,
        unitPrice: Number(activeModalItem.price || 0) + extraPrice,
        qty: modalQty
    });
    saveCart();
    closeItemModal();
    showToast(`Đã thêm ${modalQty}x ${activeModalItem.name}`);
}

function openCart() {
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
    document.getElementById('cart-overlay').classList.remove('hidden');
}

function closeCart() {
    document.getElementById('cart-drawer').classList.add('translate-x-full');
    document.getElementById('cart-overlay').classList.add('hidden');
}

function toggleCart() {
    document.getElementById('cart-drawer').classList.contains('translate-x-full') ? openCart() : closeCart();
}

function openCartFromOrderBar() {
    if (cart.length > 0) openCart();
}

function saveCart() {
    localStorage.setItem('single_store_cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartQty(cartId, delta) {
    const idx = cart.findIndex(item => item.cartId === cartId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
}

function formatCartItemOptions(item) {
    if (item.optionsSummary) return item.optionsSummary;
    const parts = [];
    if (item.size) parts.push(item.size);
    if (Array.isArray(item.toppings) && item.toppings.length) parts.push(item.toppings.join(', '));
    return parts.join(', ');
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const fee = getActiveDeliveryFee();
    const total = subtotal + fee;

    document.getElementById('cart-badge').innerText = totalItems;
    const stickyBar = document.getElementById('sticky-order-bar');
    if (stickyBar) {
        if (totalItems > 0 && window.location.hash !== '#admin') {
            stickyBar.classList.remove('hidden');
            document.getElementById('sticky-order-summary').innerText = `${totalItems} món trong giỏ`;
            document.getElementById('sticky-order-subtotal').innerText = formatVND(subtotal);
        } else {
            stickyBar.classList.add('hidden');
        }
    }

    const deliveryLabel = document.getElementById('cart-delivery-label');
    if (deliveryLabel) {
        deliveryLabel.innerText = fulfillmentMode === 'pickup'
            ? 'Phí giao hàng'
            : (computedDistanceKm ? `Phí giao hàng (${computedDistanceKm} km)` : 'Phí giao hàng');
    }

    const container = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    if (cart.length === 0) {
        container.innerHTML = `<div class="text-center py-12 text-gray-400"><i class="fa-solid fa-basket-shopping text-4xl mb-2"></i><p>Giỏ hàng trống</p></div>`;
        checkoutBtn.disabled = true;
        document.getElementById('cart-subtotal').innerText = '0đ';
        document.getElementById('cart-delivery-fee').innerText = fee === 0 ? 'Miễn phí' : formatVND(fee);
        document.getElementById('cart-total').innerText = '0đ';
        return;
    }

    checkoutBtn.disabled = false;
    container.innerHTML = cart.map(item => `
        <div class="flex justify-between gap-3 border-b pb-3">
            <div class="flex-1 space-y-0.5">
                <p class="font-bold text-sm">${escapeAttr(item.name)}</p>
                ${formatCartItemOptions(item) ? `<p class="text-xs text-gray-500 whitespace-pre-line leading-relaxed">• ${escapeAttr(formatCartItemOptions(item)).replace(/,\s*/g, '\n• ')}</p>` : ''}
                ${item.note ? `<p class="text-xs text-orange-600 italic">Ghi chú: ${escapeAttr(item.note)}</p>` : ''}
                <p class="text-sm font-semibold text-orange-600 mt-1">${formatVND(item.unitPrice * item.qty)}</p>
            </div>
            <div class="flex items-center border rounded-lg h-8 self-center">
                <button onclick="updateCartQty(${item.cartId}, -1)" class="px-2.5 text-orange-500 font-bold">-</button>
                <span class="px-2 text-xs font-bold">${item.qty}</span>
                <button onclick="updateCartQty(${item.cartId}, 1)" class="px-2.5 text-orange-500 font-bold">+</button>
            </div>
        </div>
    `).join('');

    document.getElementById('cart-subtotal').innerText = formatVND(subtotal);
    document.getElementById('cart-delivery-fee').innerText = fee === 0 ? 'Miễn phí' : formatVND(fee);
    document.getElementById('cart-total').innerText = formatVND(total);
}

function placeOrder() {
    const name = document.getElementById('customer-name').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = fulfillmentMode === 'pickup'
        ? `Lấy tại quán: ${storeInfo.address}`
        : document.getElementById('customer-address').value.trim();

    if (!name || !phone || (fulfillmentMode === 'delivery' && !address)) {
        alert(fulfillmentMode === 'pickup'
            ? 'Vui lòng nhập đầy đủ tên và số điện thoại.'
            : 'Vui lòng nhập đầy đủ tên, số điện thoại và địa chỉ giao hàng.');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const fee = getActiveDeliveryFee();
    const total = subtotal + fee;
    const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const nowTs = Date.now();

    const newOrder = {
        id: 'DH' + nowTs.toString().slice(-6),
        createdAtTs: nowTs,
        createdAt: new Date(nowTs).toLocaleString('vi-VN'),
        fulfillmentMode,
        distanceKm: fulfillmentMode === 'delivery' ? computedDistanceKm : null,
        customerName: name,
        customerPhone: phone,
        customerAddress: address,
        items: [...cart],
        subtotal,
        deliveryFee: fee,
        total,
        status: storeInfo.autoAcceptOrders ? "Đang thực hiện" : "Đơn mới",
        inProgressAtTs: storeInfo.autoAcceptOrders ? nowTs : null
    };

    knownOrderIds.add(newOrder.id);
    if (serverConnected && db) {
        db.ref(`store/orders/${newOrder.id}`).set(newOrder);
    } else {
        orders.unshift(newOrder);
        localStorage.setItem('store_orders', JSON.stringify(orders));
        if (isAdminAuthenticated) renderAdminOrders();
    }

    // Lưu lịch sử đơn trên máy khách
    myOrders = [newOrder, ...myOrders.filter(o => o.id !== newOrder.id)].slice(0, 30);
    saveMyOrders();

    document.getElementById('order-summary').innerHTML = `
        <p><span class="text-gray-500">Mã đơn:</span> <strong>#${newOrder.id}</strong></p>
        <p><span class="text-gray-500">Hình thức:</span> <strong>${fulfillmentMode === 'pickup' ? 'Lấy tại quán' : 'Giao tận nơi'}</strong></p>
        <p><span class="text-gray-500">Người nhận:</span> <strong>${escapeAttr(name)}</strong></p>
        <p><span class="text-gray-500">SĐT:</span> ${escapeAttr(phone)}</p>
        <p><span class="text-gray-500">Địa chỉ:</span> ${escapeAttr(address)}${newOrder.distanceKm ? ` (${newOrder.distanceKm} km)` : ''}</p>
        <p class="pt-1 border-t"><span class="text-gray-500">Số lượng món:</span> ${itemCount} món</p>
        <p><span class="text-gray-500">Phí ship:</span> ${fee === 0 ? 'Miễn phí' : formatVND(fee)}</p>
        <p><span class="text-gray-500">Tổng thanh toán:</span> <strong class="text-orange-600">${formatVND(total)}</strong></p>
    `;

    closeCart();
    document.getElementById('order-success-modal').classList.remove('hidden');
    cart = [];
    saveCart();
}

function closeSuccessModal() {
    document.getElementById('order-success-modal').classList.add('hidden');
}

// ==================== PHẦN QUẢN TRỊ (#admin) ====================
function switchAdminTab(tab) {
    ['orders', 'menu', 'store'].forEach(t => {
        document.getElementById(`admin-tab-${t}`).classList.toggle('hidden', t !== tab);
        const btn = document.getElementById(`tab-btn-${t}`);
        btn.classList.toggle('border-orange-500', t === tab);
        btn.classList.toggle('text-orange-600', t === tab);
        btn.classList.toggle('border-transparent', t !== tab);
        btn.classList.toggle('text-gray-500', t !== tab);
    });
}

function syncAutoAcceptToggleUI() {
    const toggle = document.getElementById('auto-accept-toggle');
    if (toggle) toggle.checked = Boolean(storeInfo.autoAcceptOrders);
}

function toggleAutoAcceptOrders(enabled) {
    storeInfo.autoAcceptOrders = Boolean(enabled);
    if (serverConnected && db) {
        db.ref('store/info/autoAcceptOrders').set(storeInfo.autoAcceptOrders);
    } else {
        localStorage.setItem('store_info', JSON.stringify(storeInfo));
    }
    showToast(storeInfo.autoAcceptOrders
        ? 'Đã bật: Đơn mới sẽ tự động chuyển sang Đang thực hiện'
        : 'Đã tắt: Đơn mới sẽ giữ ở trạng thái Đơn mới');
}

function setOrderTimeFilter(filter) {
    adminOrderTimeFilter = filter;
    const panel = document.getElementById('custom-date-range-panel');
    if (panel && filter !== 'custom') {
        panel.classList.add('hidden');
    }
    document.querySelectorAll('.order-time-filter-btn').forEach(btn => {
        const active = btn.getAttribute('data-time-filter') === filter;
        btn.classList.toggle('bg-gray-900', active);
        btn.classList.toggle('text-white', active);
        btn.classList.toggle('border-gray-900', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('text-gray-600', !active);
        btn.classList.toggle('border-gray-200', !active);
    });
    renderAdminOrders();
}

function toggleDateRangePicker() {
    const panel = document.getElementById('custom-date-range-panel');
    if (!panel) return;
    panel.classList.toggle('hidden');
}

function applyCustomDateRange() {
    const fromVal = document.getElementById('filter-date-from')?.value || '';
    const toVal = document.getElementById('filter-date-to')?.value || '';
    if (!fromVal && !toVal) {
        alert('Vui lòng chọn ít nhất ngày bắt đầu hoặc ngày kết thúc.');
        return;
    }
    if (fromVal && toVal && fromVal > toVal) {
        alert('Ngày bắt đầu không được lớn hơn ngày kết thúc.');
        return;
    }
    adminCustomDateFrom = fromVal;
    adminCustomDateTo = toVal;
    setOrderTimeFilter('custom');
}

function clearCustomDateRange() {
    adminCustomDateFrom = '';
    adminCustomDateTo = '';
    const fromInput = document.getElementById('filter-date-from');
    const toInput = document.getElementById('filter-date-to');
    if (fromInput) fromInput.value = '';
    if (toInput) toInput.value = '';
    setOrderTimeFilter('all');
}

function setOrderStatusFilter(status) {
    adminOrderStatusFilter = status || 'all';
    renderAdminOrders();
}

function isOrderInTimeFilter(order, filter) {
    if (filter === 'all') return true;
    const ts = Number(order.createdAtTs || 0);
    if (!ts) return false;
    const now = new Date();
    const orderDate = new Date(ts);

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (filter === 'today') {
        return orderDate.getTime() >= startOfToday;
    }
    if (filter === 'week') {
        const day = now.getDay(); // 0 = Chủ nhật
        const diffToMonday = day === 0 ? 6 : day - 1;
        const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - diffToMonday).getTime();
        return orderDate.getTime() >= startOfWeek;
    }
    if (filter === 'month') {
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
        return orderDate.getTime() >= startOfMonth;
    }
    if (filter === 'custom') {
        if (adminCustomDateFrom) {
            const [y, m, d] = adminCustomDateFrom.split('-').map(Number);
            const fromTs = new Date(y, m - 1, d, 0, 0, 0, 0).getTime();
            if (orderDate.getTime() < fromTs) return false;
        }
        if (adminCustomDateTo) {
            const [y, m, d] = adminCustomDateTo.split('-').map(Number);
            const toTs = new Date(y, m - 1, d, 23, 59, 59, 999).getTime();
            if (orderDate.getTime() > toTs) return false;
        }
        return true;
    }
    return true;
}

function renderAdminOrders() {
    const countEl = document.getElementById('admin-order-count');
    const container = document.getElementById('admin-orders-list');
    const summaryEl = document.getElementById('admin-filter-summary');
    const revenueEl = document.getElementById('admin-filter-revenue');
    if (!countEl || !container) return;
    countEl.innerText = orders.length;

    const filtered = orders.filter(order => {
        const matchTime = isOrderInTimeFilter(order, adminOrderTimeFilter);
        const matchStatus = adminOrderStatusFilter === 'all' || order.status === adminOrderStatusFilter;
        return matchTime && matchStatus;
    });

    const filteredRevenue = filtered.reduce((sum, o) => sum + Number(o.total || 0), 0);
    if (summaryEl) summaryEl.innerText = `Hiển thị ${filtered.length} / ${orders.length} đơn hàng`;
    if (revenueEl) revenueEl.innerText = `Tổng tiền: ${formatVND(filteredRevenue)}`;

    if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-white rounded-2xl p-10 text-center text-gray-400 border">Không có đơn hàng nào khớp bộ lọc.</div>`;
        return;
    }

    container.innerHTML = filtered.map(order => `
        <div class="bg-white rounded-2xl p-5 shadow-sm border space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b">
                <div>
                    <span class="font-bold text-gray-900">Đơn #${escapeAttr(order.id)}</span>
                    <span class="text-xs text-gray-400 ml-2">${escapeAttr(order.createdAt)}</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    ${orderStatuses.map(s => {
                        const active = order.status === s;
                        return `<button type="button" onclick="updateOrderStatus('${order.id}', '${s}')" aria-pressed="${active}" class="text-xs font-semibold border rounded-lg px-3 py-1.5 transition ${getStatusButtonClass(s, active)}">${s}</button>`;
                    }).join('')}
                    <button type="button" onclick="deleteOrder('${order.id}')" class="text-red-500 hover:bg-red-50 p-1.5 rounded-lg ml-1" title="Xóa đơn">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div class="space-y-1">
                    <p><i class="fa-solid fa-user text-gray-400 w-5"></i> <strong>${escapeAttr(order.customerName)}</strong></p>
                    <p><i class="fa-solid fa-phone text-gray-400 w-5"></i> ${escapeAttr(order.customerPhone)}</p>
                    <p><i class="fa-solid ${order.fulfillmentMode === 'pickup' ? 'fa-store' : 'fa-location-dot'} text-gray-400 w-5"></i> ${escapeAttr(order.customerAddress)}${order.distanceKm ? ` (${order.distanceKm} km)` : ''}</p>
                </div>
                <div class="bg-gray-50 rounded-xl p-3 space-y-2">
                    ${(order.items || []).map(i => `
                        <div class="flex justify-between items-start gap-2 text-xs pb-1.5 border-b border-gray-200/70 last:border-b-0 last:pb-0">
                            <div class="space-y-0.5 min-w-0">
                                <p class="font-medium text-gray-900"><strong>${i.qty}x</strong> ${escapeAttr(i.name)}</p>
                                ${formatCartItemOptions(i) ? `<p class="text-[11px] text-gray-500 pl-3 whitespace-pre-line leading-relaxed">• ${escapeAttr(formatCartItemOptions(i)).replace(/,\s*/g, '\n• ')}</p>` : ''}
                                ${i.note ? `<p class="text-[11px] text-orange-600 italic pl-3">Ghi chú: ${escapeAttr(i.note)}</p>` : ''}
                            </div>
                            <span class="font-semibold whitespace-nowrap">${formatVND(i.unitPrice * i.qty)}</span>
                        </div>
                    `).join('')}
                    <div class="flex justify-between text-sm font-bold pt-2 border-t text-orange-600">
                        <span>Tổng cộng ${order.fulfillmentMode === 'pickup' ? '(lấy tại quán)' : '(gồm ship)'}</span>
                        <span>${formatVND(order.total)}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function updateOrderStatus(orderId, status) {
    const normalized = normalizeOrderStatus(status);
    const existing = orders.find(o => o.id === orderId);
    const updates = { status: normalized };

    if (normalized === 'Đang thực hiện') {
        updates.inProgressAtTs = existing?.inProgressAtTs || Date.now();
    }

    if (serverConnected && db) {
        db.ref(`store/orders/${orderId}`).update(updates);
    } else {
        const idx = orders.findIndex(o => o.id === orderId);
        if (idx !== -1) {
            orders[idx] = { ...orders[idx], ...updates };
            localStorage.setItem('store_orders', JSON.stringify(orders));
            renderAdminOrders();
            const myModal = document.getElementById('my-orders-modal');
            if (myModal && !myModal.classList.contains('hidden')) renderMyOrdersModal();
        }
    }
}

function deleteOrder(orderId) {
    if (!confirm('Bạn có chắc muốn xóa đơn hàng này?')) return;
    knownOrderIds.delete(orderId);
    if (serverConnected && db) {
        db.ref(`store/orders/${orderId}`).remove();
    } else {
        orders = orders.filter(o => o.id !== orderId);
        localStorage.setItem('store_orders', JSON.stringify(orders));
        renderAdminOrders();
    }
}

function populateMenuCategorySelect(selectedId) {
    const select = document.getElementById('item-category');
    if (!select) return;
    const prev = selectedId || select.value;
    select.innerHTML = storeCategories.map(cat => `<option value="${escapeAttr(cat.id)}">${escapeAttr(cat.name)}</option>`).join('');
    if (prev && storeCategories.some(c => c.id === prev)) select.value = prev;
}

function renderAdminCategories() {
    const tbody = document.getElementById('admin-category-tbody');
    if (!tbody) return;
    tbody.innerHTML = storeCategories.map(cat => {
        const count = menuItems.filter(m => m.category === cat.id).length;
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-4 py-3 font-semibold text-gray-900">${escapeAttr(cat.name)}</td>
                <td class="px-4 py-3 text-gray-600">${count} món</td>
                <td class="px-4 py-3 text-right space-x-1 whitespace-nowrap">
                    <button onclick="editCategoryItem('${escapeAttr(cat.id)}')" class="text-blue-600 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg text-xs font-semibold">Sửa</button>
                    <button onclick="deleteCategoryItem('${escapeAttr(cat.id)}')" class="text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg text-xs font-semibold">Xóa</button>
                </td>
            </tr>
        `;
    }).join('');
}

function saveCategoryItem(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-category-id').value;
    const name = document.getElementById('category-name').value.trim();
    if (!name) return;

    if (editId) {
        const idx = storeCategories.findIndex(c => c.id === editId);
        if (idx !== -1) storeCategories[idx].name = name;
    } else {
        const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'cat';
        const uniqueId = storeCategories.some(c => c.id === slug) ? `${slug}_${Date.now().toString().slice(-4)}` : slug;
        storeCategories.push({ id: uniqueId, name });
    }

    if (serverConnected) {
        setPath('store/categories', storeCategories);
    } else {
        localStorage.setItem('store_categories', JSON.stringify(storeCategories));
        renderCategories(); populateMenuCategorySelect(); renderAdminCategories(); renderAdminMenuTable();
    }
    resetCategoryForm();
    showToast('Đã đồng bộ danh mục lên server');
}

function editCategoryItem(id) {
    const cat = storeCategories.find(c => c.id === id);
    if (!cat) return;
    document.getElementById('category-form-title').innerText = 'Sửa danh mục';
    document.getElementById('edit-category-id').value = cat.id;
    document.getElementById('category-name').value = cat.name;
}

function deleteCategoryItem(id) {
    if (storeCategories.length <= 1) return alert('Cần giữ lại ít nhất 1 danh mục.');
    if (menuItems.some(m => m.category === id) && !confirm('Danh mục đang có món ăn, chuyển sang danh mục đầu tiên?')) return;
    storeCategories = storeCategories.filter(c => c.id !== id);
    const fallbackId = storeCategories[0].id;
    menuItems = menuItems.map(m => m.category === id ? { ...m, category: fallbackId } : m);
    if (currentCategory === id) currentCategory = 'all';

    if (serverConnected) {
        setPath('store/categories', storeCategories);
        setPath('store/menu', menuItems);
    } else {
        localStorage.setItem('store_categories', JSON.stringify(storeCategories));
        localStorage.setItem('menu_items', JSON.stringify(menuItems));
        refreshAllViews();
    }
}

function resetCategoryForm() {
    document.getElementById('admin-category-form').reset();
    document.getElementById('edit-category-id').value = '';
    document.getElementById('category-form-title').innerText = 'Quản lý danh mục';
}

function renderOptionGroupsEditor(groups) {
    const container = document.getElementById('admin-option-groups');
    if (!groups || groups.length === 0) {
        container.innerHTML = `<p class="text-xs text-gray-400 italic">Chưa có nhóm tùy chọn nào.</p>`;
        return;
    }
    container.innerHTML = groups.map((group, gIdx) => `
        <div class="option-group-card bg-white border rounded-xl p-3.5 space-y-3">
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input type="text" value="${escapeAttr(group.name)}" placeholder="Tên nhóm" class="opt-group-name sm:col-span-5 border rounded-lg px-2.5 py-1.5 text-sm">
                <select class="opt-group-type sm:col-span-3 border rounded-lg px-2.5 py-1.5 text-sm">
                    <option value="single" ${group.type !== 'multiple' ? 'selected' : ''}>Chọn 1 (Radio)</option>
                    <option value="multiple" ${group.type === 'multiple' ? 'selected' : ''}>Chọn nhiều (Checkbox)</option>
                </select>
                <label class="sm:col-span-3 flex items-center gap-1.5 text-xs font-medium">
                    <input type="checkbox" class="opt-group-required accent-orange-500" ${group.required ? 'checked' : ''}> Bắt buộc
                </label>
                <button type="button" onclick="removeOptionGroupEditor(${gIdx})" class="sm:col-span-1 text-red-500 hover:bg-red-50 py-1.5 rounded-lg text-center"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="space-y-2 pl-2 border-l-2 border-orange-200">
                ${(group.choices || []).map((choice, cIdx) => `
                    <div class="flex flex-wrap sm:flex-nowrap gap-2 items-center">
                        <input type="text" value="${escapeAttr(choice.name)}" placeholder="Tên lựa chọn" class="opt-choice-name flex-1 border rounded-lg px-2.5 py-1.5 text-xs">
                        <input type="number" min="0" value="${Number(choice.add || 0)}" placeholder="Giá thêm" class="opt-choice-add w-28 border rounded-lg px-2.5 py-1.5 text-xs">
                        <button type="button" onclick="removeOptionChoiceEditor(${gIdx}, ${cIdx})" class="text-gray-400 hover:text-red-500 px-2 py-1"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                `).join('')}
                <button type="button" onclick="addOptionChoiceEditor(${gIdx})" class="text-xs text-orange-600 font-semibold hover:underline">+ Thêm lựa chọn</button>
            </div>
        </div>
    `).join('');
}

function readOptionGroupsFromEditor() {
    const cards = Array.from(document.querySelectorAll('#admin-option-groups .option-group-card'));
    const result = [];
    cards.forEach((card, idx) => {
        const name = card.querySelector('.opt-group-name')?.value.trim();
        const type = card.querySelector('.opt-group-type')?.value || 'single';
        const required = Boolean(card.querySelector('.opt-group-required')?.checked);
        const choices = [];
        card.querySelectorAll('.opt-choice-name').forEach((nameInput, cIdx) => {
            const cName = nameInput.value.trim();
            const addInput = card.querySelectorAll('.opt-choice-add')[cIdx];
            if (cName) choices.push({ name: cName, add: Math.max(0, Number(addInput?.value || 0)) });
        });
        if (name && choices.length > 0) result.push({ id: `grp_${Date.now()}_${idx}`, name, type, required, choices });
    });
    return result;
}

function addOptionGroupEditor() {
    const current = readOptionGroupsFromEditor();
    current.push({ id: `grp_${Date.now()}`, name: 'Tùy chọn mới', type: 'single', required: false, choices: [{ name: 'Mặc định', add: 0 }] });
    renderOptionGroupsEditor(current);
}

function applyDefaultOptionPreset() { renderOptionGroupsEditor(createDefaultFoodOptions()); }
function removeOptionGroupEditor(gIdx) { const c = readOptionGroupsFromEditor(); c.splice(gIdx, 1); renderOptionGroupsEditor(c); }
function addOptionChoiceEditor(gIdx) { const c = readOptionGroupsFromEditor(); if (c[gIdx]) { c[gIdx].choices.push({ name: '', add: 0 }); renderOptionGroupsEditor(c); } }
function removeOptionChoiceEditor(gIdx, cIdx) { const c = readOptionGroupsFromEditor(); if (c[gIdx]) { c[gIdx].choices.splice(cIdx, 1); renderOptionGroupsEditor(c); } }

function renderAdminMenuTable() {
    const tbody = document.getElementById('admin-menu-tbody');
    if (!tbody) return;
    tbody.innerHTML = menuItems.map(item => {
        const groupCount = (item.options || []).length;
        const optCount = (item.options || []).reduce((sum, g) => sum + (g.choices || []).length, 0);
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-4 py-3 flex items-center gap-3">
                    <img src="${item.img || 'https://via.placeholder.com/80?text=Mon'}" class="w-10 h-10 rounded-lg object-cover">
                    <div>
                        <p class="font-semibold text-gray-900">${escapeAttr(item.name)}</p>
                        <p class="text-xs text-gray-400">${groupCount} nhóm tùy chọn (${optCount} lựa chọn)</p>
                    </div>
                </td>
                <td class="px-4 py-3 text-gray-600">${escapeAttr(getCategoryName(item.category))}</td>
                <td class="px-4 py-3 font-semibold text-orange-600">${formatVND(item.price)}</td>
                <td class="px-4 py-3 text-right space-x-1 whitespace-nowrap">
                    <button onclick="editMenuItem(${item.id})" class="text-blue-600 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg text-xs font-semibold">Sửa</button>
                    <button onclick="deleteMenuItem(${item.id})" class="text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg text-xs font-semibold">Xóa</button>
                </td>
            </tr>
        `;
    }).join('');
}

function saveMenuItem(e) {
    e.preventDefault();
    const editId = document.getElementById('edit-item-id').value;
    const itemData = {
        name: document.getElementById('item-name').value.trim(),
        category: document.getElementById('item-category').value,
        price: Number(document.getElementById('item-price').value),
        img: document.getElementById('item-img').value.trim(),
        desc: document.getElementById('item-desc').value.trim(),
        options: readOptionGroupsFromEditor()
    };
    if (editId) {
        const idx = menuItems.findIndex(m => m.id === Number(editId));
        if (idx !== -1) menuItems[idx] = { ...menuItems[idx], ...itemData };
    } else {
        menuItems.push({ id: Date.now(), ...itemData });
    }

    if (serverConnected) {
        setPath('store/menu', menuItems);
    } else {
        localStorage.setItem('menu_items', JSON.stringify(menuItems));
        renderMenu(); renderAdminMenuTable(); renderAdminCategories();
    }
    resetMenuForm();
    showToast('Đã đồng bộ thực đơn lên server');
}

function editMenuItem(id) {
    const item = normalizeMenuItem(menuItems.find(m => m.id === id) || {});
    if (!item.id) return;
    populateMenuCategorySelect(item.category);
    document.getElementById('menu-form-title').innerText = 'Chỉnh sửa món ăn';
    document.getElementById('edit-item-id').value = item.id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-category').value = item.category;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-img').value = item.img || '';
    document.getElementById('item-desc').value = item.desc || '';
    updateImagePreview('item');
    document.getElementById('item-img-status').classList.add('hidden');
    renderOptionGroupsEditor(item.options);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function deleteMenuItem(id) {
    if (!confirm('Bạn có chắc muốn xóa món này khỏi thực đơn?')) return;
    menuItems = menuItems.filter(m => m.id !== id);
    if (serverConnected) {
        setPath('store/menu', menuItems);
    } else {
        localStorage.setItem('menu_items', JSON.stringify(menuItems));
        renderMenu(); renderAdminMenuTable(); renderAdminCategories();
    }
}

function resetMenuForm() {
    document.getElementById('admin-menu-form').reset();
    document.getElementById('edit-item-id').value = '';
    document.getElementById('menu-form-title').innerText = 'Thêm món mới';
    document.getElementById('item-img-preview').classList.add('hidden');
    document.getElementById('item-img-status').classList.add('hidden');
    populateMenuCategorySelect();
    renderOptionGroupsEditor(createDefaultFoodOptions());
}

function fillStoreForm() {
    document.getElementById('store-input-name').value = storeInfo.name;
    document.getElementById('store-input-tagline').value = storeInfo.tagline || '';
    document.getElementById('store-input-address').value = storeInfo.address;
    document.getElementById('store-input-hours').value = storeInfo.hours || '';
    document.getElementById('store-input-phone').value = storeInfo.phone || '';
    document.getElementById('store-input-fee').value = storeInfo.deliveryFee;
    document.getElementById('store-input-fee-per-km').value = storeInfo.feePerKm ?? 5000;
    document.getElementById('store-input-cover').value = storeInfo.coverImg || '';
    const gmapsInput = document.getElementById('store-input-gmaps-key');
    if (gmapsInput) gmapsInput.value = storeInfo.googleMapsApiKey || '';
    updateImagePreview('cover');
}

function saveStoreInfo(e) {
    e.preventDefault();
    storeInfo = {
        name: document.getElementById('store-input-name').value.trim(),
        tagline: document.getElementById('store-input-tagline').value.trim(),
        address: document.getElementById('store-input-address').value.trim(),
        hours: document.getElementById('store-input-hours').value.trim(),
        phone: document.getElementById('store-input-phone').value.trim(),
        deliveryFee: Number(document.getElementById('store-input-fee').value),
        feePerKm: Number(document.getElementById('store-input-fee-per-km').value),
        autoAcceptOrders: Boolean(storeInfo.autoAcceptOrders),
        googleMapsApiKey: (document.getElementById('store-input-gmaps-key')?.value || '').trim(),
        coverImg: document.getElementById('store-input-cover').value.trim()
    };
    if (serverConnected) {
        setPath('store/info', storeInfo);
    } else {
        localStorage.setItem('store_info', JSON.stringify(storeInfo));
        renderStoreInfo(); setFulfillmentMode(fulfillmentMode);
    }
    showToast('Đã đồng bộ thông tin quán lên server');
}

// Khởi động
initServerSync();
bindImageDropzone('item');
bindImageDropzone('cover');
startCountdownTicker();
updateMyOrdersBadge();
handleRoute();
subscribeServerData();
