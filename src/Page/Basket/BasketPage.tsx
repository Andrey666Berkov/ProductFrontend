import BasketList from "./Children/BasketList";
import PayCreator from "./Children/Order/PayCreator";


const BasketPage = () => {
  return (
    <div className="min-h-screen w-full flex justify-center">
      <div className="w-full max-w-6xl px-4 py-6">
        {/* Заголовок */}
        <h1 className="text-2xl font-semibold mb-6">Корзина</h1>

        {/* Основная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Левая колонка: товары */}
          <div className="lg:col-span-2 space-y-4">
            <div className="
            rounded-xl shadow-sm p-4">
              <h2 className="text-lg font-medium mb-3">
                Товары в корзине
              </h2>
              <BasketList />
            </div>            
          </div>

          {/* Правая колонка: оплата */}
          <div className="rounded-xl  p-4 lg:sticky lg:top-4">
            <h2 className="text-lg font-medium mb-3">
              Оформление заказа
            </h2>
            <PayCreator />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasketPage;