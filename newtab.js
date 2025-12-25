// 你的C++知识点语料库
const cppKnowledgeBase = [
    {
        question: "`std::move` 的作用是什么？它真的会“移动”数据吗？",
        answer: "`std::move` 本身并不移动任何数据。它是一个简单的类型转换（强制转换为右值引用），告诉编译器该对象可以被“移动”。实际的移动操作发生在该对象的移动构造函数或移动赋值运算符中。"
    },
    {
        question: "什么是 RAII？请举例说明其在 C++ 中的应用。",
        answer: "RAII（Resource Acquisition Is Initialization）是一种 C++ 编程技巧，将资源（内存、文件句柄、锁等）的生命周期与对象的生命周期绑定。对象构造时获取资源，析构时自动释放。例如 `std::unique_ptr`, `std::fstream`, `std::lock_guard` 都是 RAII 的典型应用。"
    },
    {
        question: "`constexpr` 和 `const` 的主要区别是什么？",
        answer: "`const` 主要表示“运行时常量性”（编译期或运行期初始化，值不可修改）。`constexpr` 表示“编译期常量性”，要求值必须在编译期就能确定。`constexpr` 可以用于变量、函数和构造函数，能用于需要编译期常量的上下文（如数组大小、模板参数）。"
    },
    {
        question: "什么是 SFINAE？它在现代 C++ 中有何替代方案？",
        answer: "SFINAE（Substitution Failure Is Not An Error）是一种模板元编程技术：在模板特化过程中，如果替换失败，编译器会从重载集中移除该特化，而不是报错。现代 C++ (C++17/20) 提供了更清晰的替代方案，如 `if constexpr` 和 `concepts`。"
    },
    {
        question: "解释一下‘返回值优化’(RVO) 和‘命名返回值优化’(NRVO)。",
        answer: "RVO (Return Value Optimization) 是编译器的一种优化技术，允许函数直接在返回目的地构造对象，避免拷贝。NRVO (Named RVO) 是 RVO 的一种，即使返回的对象有名称，编译器也能进行优化。在 C++17 中，RVO 在某些情况下成为强制要求。"
    },
    {
        question: "`virtual` 析构函数的作用是什么？何时需要使用？",
        answer: "当通过基类指针删除派生类对象时，如果基类析构函数不是 `virtual` 的，则会导致未定义行为（通常只调用基类析构函数，派生类部分未被正确销毁）。因此，如果一个类设计为会被继承（作为多态基类），就应该将其析构函数声明为 `virtual`。"
    }
];

// 从数组中随机选取不重复的 n 个项目
function getRandomItems(array, n) {
    const shuffled = [...array].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
}

// 创建并显示卡片
function displayCards() {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = ''; // 清空现有内容

    // 随机选取 3-5 条知识点
    const count = Math.floor(Math.random() * 3) + 3; // 3, 4, 或 5
    const selectedItems = getRandomItems(cppKnowledgeBase, count);

    selectedItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>❓ ${item.question}</h3>
            <div class="answer">💡 <strong>解答：</strong> ${item.answer}</div>
        `;
        // 点击卡片显示/隐藏答案
        card.addEventListener('click', function() {
            const answerDiv = this.querySelector('.answer');
            answerDiv.style.display = answerDiv.style.display === 'block' ? 'none' : 'block';
        });
        container.appendChild(card);
    });
}

// 页面加载时显示卡片
document.addEventListener('DOMContentLoaded', displayCards);

// “换一组复习”按钮点击事件
document.getElementById('refreshBtn').addEventListener('click', displayCards);

// 可选：从 chrome.storage 中读取用户自定义的语料库（进阶功能）
// 初始化时检查是否有用户自定义数据
chrome.storage.sync.get(['userKnowledgeBase'], function(result) {
    if (result.userKnowledgeBase && result.userKnowledgeBase.length > 0) {
        // 如果用户有自定义数据，可以将其与默认语料库合并
        // 例如：const allItems = [...cppKnowledgeBase, ...result.userKnowledgeBase];
        // 然后使用 allItems 代替 cppKnowledgeBase
    }
});