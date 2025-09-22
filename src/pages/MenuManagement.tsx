import React, { useState } from 'react';
import { Plus, Edit, Trash2, Eye, EyeOff, X, ChefHat, Tag, DollarSign, Wifi, WifiOff, CheckCircle } from 'lucide-react';
import Select, { SingleValue } from 'react-select';

interface Dish {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
  deleted: boolean;
}

interface NewDish {
  name: string;
  description: string;
  price: string;
  category: string;
  available: boolean;
}

interface SelectOption {
  value: string;
  label: string;
}

type SyncStatus = 'synced' | 'syncing' | 'error';

const MenuManagement = () => {
  const [dishes, setDishes] = useState<Dish[]>([
    { id: 1, name: 'Margherita Pizza', description: 'Classic pizza with tomato, mozzarella, and basil', price: 15.99, category: 'Pizza', available: true, deleted: false },
    { id: 2, name: 'Caesar Salad', description: 'Fresh romaine lettuce with caesar dressing', price: 12.99, category: 'Salads', available: true, deleted: false },
    { id: 3, name: 'Chicken Burger', description: 'Grilled chicken breast with lettuce and tomato', price: 14.99, category: 'Burgers', available: false, deleted: false },
    { id: 4, name: 'Pasta Carbonara', description: 'Creamy pasta with bacon and parmesan', price: 16.99, category: 'Pasta', available: true, deleted: false },
  ]);
  
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('synced');

  const [showAddDish, setShowAddDish] = useState<boolean>(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<boolean>(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [dishToDelete, setDishToDelete] = useState<Dish | null>(null);
  const [newDish, setNewDish] = useState<NewDish>({
    name: '',
    description: '',
    price: '',
    category: '',
    available: true
  });

  const categories: string[] = ['Pizza', 'Burgers', 'Salads', 'Pasta', 'Desserts', 'Beverages'];
  const allCategories: string[] = ['All', ...categories];

  const filteredDishes = selectedCategory === 'All' 
    ? dishes.filter(dish => !dish.deleted)
    : dishes.filter(dish => dish.category === selectedCategory && !dish.deleted);

  const handleAddDish = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const dish = {
      id: dishes.length + 1,
      ...newDish,
      price: parseFloat(newDish.price)
    };
    setDishes([...dishes, dish]);
    setNewDish({ name: '', description: '', price: '', category: '', available: true });
    setShowAddDish(false);
  };

  const handleEditDish = (dish: Dish): void => {
    setEditingDish(dish);
    setNewDish({
      name: dish.name,
      description: dish.description,
      price: dish.price.toString(),
      category: dish.category,
      available: dish.available
    });
    setShowAddDish(true);
  };

  const handleUpdateDish = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setDishes(dishes.map(dish => 
      dish.id === editingDish.id 
        ? { ...dish, ...newDish, price: parseFloat(newDish.price) }
        : dish
    ));
    setEditingDish(null);
    setNewDish({ name: '', description: '', price: '', category: '', available: true });
    setShowAddDish(false);
  };

  const handleDeleteDish = (dish: Dish): void => {
    setDishToDelete(dish);
    setShowDeleteConfirm(true);
  };

  const confirmDeleteDish = (): void => {
    setSyncStatus('syncing');
    // Soft delete - mark as deleted instead of removing
    setDishes(dishes.map(dish => 
      dish.id === dishToDelete.id ? { ...dish, deleted: true } : dish
    ));
    // Simulate sync with bot
    setTimeout(() => setSyncStatus('synced'), 1500);
    setShowDeleteConfirm(false);
    setDishToDelete(null);
  };

  const toggleAvailability = (id: number): void => {
    setSyncStatus('syncing');
    setDishes(dishes.map(dish => 
      dish.id === id ? { ...dish, available: !dish.available } : dish
    ));
    // Simulate real-time sync with bot
    setTimeout(() => setSyncStatus('synced'), 1500);
  };

  const getCategoryColor = (category: string): string => {
    const colors = {
      Pizza: 'from-red-500 to-orange-500',
      Burgers: 'from-yellow-500 to-orange-500',
      Salads: 'from-green-500 to-emerald-500',
      Pasta: 'from-blue-500 to-cyan-500',
      Desserts: 'from-pink-500 to-purple-500',
      Beverages: 'from-indigo-500 to-blue-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              Menu Management
            </h1>
            <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
              syncStatus === 'synced' ? 'bg-green-100 text-green-700' :
              syncStatus === 'syncing' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              {syncStatus === 'synced' ? <CheckCircle className="h-4 w-4 mr-1" /> :
               syncStatus === 'syncing' ? <Wifi className="h-4 w-4 mr-1 animate-pulse" /> :
               <WifiOff className="h-4 w-4 mr-1" />}
              {syncStatus === 'synced' ? 'Synced with Bot' :
               syncStatus === 'syncing' ? 'Syncing...' :
               'Sync Error'}
            </div>
          </div>
          <p className="text-gray-600 mt-1">Real-time menu synchronization with restaurant bot</p>
        </div>
        <button
          onClick={() => setShowAddDish(true)}
          className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center font-medium"
        >
          <Plus className="mr-2 h-5 w-5" />
          Add Dish
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 shadow-lg">
              <ChefHat className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{dishes.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg">
              <Eye className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Available</p>
              <p className="text-2xl font-bold text-gray-900">{dishes.filter(d => d.available).length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 shadow-lg">
              <EyeOff className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Unavailable</p>
              <p className="text-2xl font-bold text-gray-900">{dishes.filter(d => !d.available).length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
          <div className="flex items-center">
            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg">
              <Tag className="h-6 w-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {allCategories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                : 'bg-white/80 text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Add/Edit Dish Modal */}
      {showAddDish && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md animate-scaleIn border border-gray-200 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingDish ? 'Edit Dish' : 'Add New Dish'}
              </h3>
              <button
                onClick={() => {
                  setShowAddDish(false);
                  setEditingDish(null);
                  setNewDish({ name: '', description: '', price: '', category: '', available: true });
                }}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={editingDish ? handleUpdateDish : handleAddDish}>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dish Name</label>
                  <input
                    type="text"
                    value={newDish.name}
                    onChange={(e) => setNewDish({...newDish, name: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    placeholder="Enter dish name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newDish.description}
                    onChange={(e) => setNewDish({...newDish, description: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    rows="3"
                    placeholder="Describe the dish"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={newDish.price}
                    onChange={(e) => setNewDish({...newDish, price: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <Select<SelectOption>
                    value={newDish.category ? { value: newDish.category, label: newDish.category } : null}
                    onChange={(option: SingleValue<SelectOption>) => setNewDish({...newDish, category: option ? option.value : ''})}
                    options={categories.map(category => ({ value: category, label: category }))}
                    placeholder="Select Category"
                    isClearable
                    styles={{
                      control: (base) => ({
                        ...base,
                        borderRadius: '12px',
                        border: '1px solid #e5e7eb',
                        padding: '4px',
                        '&:hover': { borderColor: '#f97316' },
                        '&:focus-within': { borderColor: '#f97316', boxShadow: '0 0 0 2px rgba(249, 115, 22, 0.2)' }
                      })
                    }}
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={newDish.available}
                    onChange={(e) => setNewDish({...newDish, available: e.target.checked})}
                    className="w-5 h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <label className="text-sm font-medium text-gray-700">Available for orders</label>
                </div>
              </div>
              <div className="mt-8 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddDish(false);
                    setEditingDish(null);
                    setNewDish({ name: '', description: '', price: '', category: '', available: true });
                  }}
                  className="px-6 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
                >
                  {editingDish ? 'Update' : 'Add'} Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && dishToDelete && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/90 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-full max-w-md animate-scaleIn border border-gray-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Delete Dish</h3>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                <Trash2 className="h-8 w-8" />
              </div>
              <p className="text-gray-700">Are you sure you want to delete:</p>
              <p className="font-semibold text-gray-900 mt-2">{dishToDelete.name}</p>
              <p className="text-sm text-gray-500">${dishToDelete.price}</p>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
              <p className="text-sm text-yellow-800">
                This dish will be removed from the menu but historical data will be preserved for analytics.
              </p>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-6 py-3 border border-gray-200 rounded-xl text-gray-700 hover:bg-gray-50 transition-all duration-200 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteDish}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-medium"
              >
                Delete Dish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDishes.map((dish) => (
          <div key={dish.id} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden group">
            <div className={`h-2 bg-gradient-to-r ${getCategoryColor(dish.category)}`}></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{dish.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{dish.description}</p>
                  <div className="flex items-center space-x-3">
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      dish.category === 'Pizza' ? 'bg-red-100 text-red-800' :
                      dish.category === 'Burgers' ? 'bg-yellow-100 text-yellow-800' :
                      dish.category === 'Salads' ? 'bg-green-100 text-green-800' :
                      dish.category === 'Pasta' ? 'bg-blue-100 text-blue-800' :
                      dish.category === 'Desserts' ? 'bg-pink-100 text-pink-800' :
                      'bg-indigo-100 text-indigo-800'
                    }`}>
                      {dish.category}
                    </span>
                    <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
                      dish.available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {dish.available ? 'Available' : 'Unavailable'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-1" />
                  <span className="text-xl font-bold text-gray-900">{dish.price}</span>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => toggleAvailability(dish.id)}
                    className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                      dish.available ? 'text-orange-600 hover:bg-orange-50' : 'text-green-600 hover:bg-green-50'
                    }`}
                    title={dish.available ? 'Mark as unavailable' : 'Mark as available'}
                  >
                    {dish.available ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button 
                    onClick={() => handleEditDish(dish)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 hover:scale-110"
                    title="Edit dish"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteDish(dish)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all duration-200 hover:scale-110"
                    title="Delete dish"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredDishes.length === 0 && (
        <div className="text-center py-12">
          <ChefHat className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No dishes found</h3>
          <p className="text-gray-600">No dishes match the selected category.</p>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;