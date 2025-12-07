from django.urls import path
from .views import employee_list, remove_employee, get_employee_id, update_employee, delete_all, search_list

urlpatterns = [
    path('employees/', employee_list, name='employee_list'),
    path('employees/<int:employee_id>/', remove_employee, name='employee_detail'),
    path('employees/details/<int:employee_id>/', get_employee_id, name="fetch employee"),
    path('employee/update/<int:employee_id>/', update_employee, name="employee_update"),
    path('employees/delete-all/', delete_all, name="delete_all"),
    path('employees/search/', search_list, name="employee search")
]
