

const tabContentData = [
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam labore at magni libero alias nemo necessitatibus voluptatem a nesciunt? Nisi sed alias, eveniet praesentium quasi architecto harum explicabo eligendi repellat.Totam dicta velit impedit soluta, facilis minus ratione unde veniam, non corrupti nemo pariatur nihil dolore quia sequi asperiores, aliquam in amet illo tempore quas! A voluptates in at ipsum. Nulla repudiandae iusto praesentium officia cupiditate, esse quas inventore itaque quo, placeat voluptate, ipsum quod neque. Porro quis a praesentium repudiandae aliquid nesciunt doloremque quae blanditiis natus, id placeat laudantium.Beatae ex repudiandae maxime explicabo magni re  Maxime adipisci, sint vitae reiciendis magnam rerum temporibus amet quo velit pariatur debitis. Nostrum est atque adipisci eveniet voluptates recusandae cupiditate modi eius, cum distinctio exercitationem provident facilis quas sequi.Dicta autem odio tempora error vero ab consequatur asperiores temporibus, commodi soluta laudantium distinctio sapiente placeat omnis itaque exercitationem, explicabo, cumque inventore cum voluptas earum pariatur similique aspernatur eveniet. Ipsam. Numquam recusandae, quia eos placeat cupiditate quisquam beatae. Repellendus sed nemo voluptates distinctio exercitationem ut ratione, doloribus, voluptas atque laboriosam deserunt fugiat neque et, doloremque necessitatibus vitae impedit fuga eum? Consequuntur nam hic debitis suscipit magni! Molestias ipsam et nostrum quaerat eius blanditiis laborum, quibusdam, nisi ",
    "Maxime adipisci, sint vitae reiciendis magnam rerum temporibus amet quo velit pariatur debitis. Nostrum est atque adipisci eveniet voluptates recusandae cupiditate modi eius, cum distinctio exercitationem provident facilis quas sequi. Dicta autem odio tempora error vero ab consequatur asperiores temporibus, commodi soluta laudantium distinctio sapiente placeat omnis itaque exercitationem, explicabo, cumque inventore cum voluptas earum pariatur similique aspernatur eveniet. Ipsam. Numquam recusandae, quia eos placeat cupiditate quisquam beatae. Repellendus sed nemo voluptates distinctio exercitationem ut ratione, doloribus, voluptas atque laboriosam deserunt fugiat neque et, doloremque necessitatibus vitae impedit fuga eum?Consequuntur nam hic debitis suscipit magni! Molestias ipsam et nostrum quaerat eius blanditiis laborum, quibusdam, nisi quisquam fuga voluptatem in iure ratione eaque officia, dolorem sed placeat obcaecati enim ea!",
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam labore at magni libero alias nemo necessitatibus voluptatem a nesciunt? Nisi sed alias, eveniet praesentium quasi architecto harum explicabo eligendi repellat.Totam dicta velit impedit soluta, facilis minus ratione unde veniam, non corrupti nemo pariatur nihil dolore quia sequi asperiores, aliquam in amet illo tempore quas! A voluptates in at ipsum.Nulla repudiandae iusto praesentium officia cupiditate, esse quas inventore itaque quo, placeat voluptate, ipsum quod neque. Porro quis a praesentium repudiandae aliquid nesciunt doloremque quae blanditiis natus, id placeat laudantium.Dicta autem odio tempora error vero ab consequatur asperiores temporibus, commodi soluta laudantium distinctio sapiente placeat omnis itaque exercitationem, explicabo, cumque inventore cum voluptas earum pariatur similique aspernatur eveniet. Ipsam.Numquam recusandae, quia eos placeat cupiditate quisquam beatae. Repellendus sed nemo voluptates distinctio exercitationem ut ratione, doloribus, voluptas atque laboriosam deserunt fugiat neque et, doloremque necessitatibus vitae impedit fuga eum?"
]

const tabBlock = document.querySelector(".leftSide");
const rightSide = document.querySelector(".rightSide");
let currentContent = 0;
let prevTab = null

const tabContent = document.createElement("div");
tabContent.className = "tabContent";
tabContent.innerText = tabContentData[currentContent];
rightSide.append(tabContent)

tabBlock.addEventListener("click", (evt) => {
  
    if (!evt.target.matches("button")) return
      const index = Number(evt.target.dataset.index);
    currentContent = index;
    tabContent.textContent = tabContentData[currentContent];
    if (prevTab) {
       prevTab.classList.remove("tabActive");
    }
    evt.target.classList.add("tabActive");
    prevTab = evt.target

    tabContent.classList.remove("tabContActive");
     setTimeout(() => {
        tabContent.textContent = tabContentData[currentContent];
        tabContent.classList.add("tabContActive");
    },1000);
})