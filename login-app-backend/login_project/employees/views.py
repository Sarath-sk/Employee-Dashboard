from django.shortcuts import render
from django.db.models import Q
from .models import Employee
from .serializers import EmployeeSerializer
from django.http import JsonResponse
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
# Create your views here.


@api_view(['GET', 'POST'])
def employee_list(request):
    if request.method == 'GET':
        employees = Employee.objects.all().order_by('id')
        serializer = EmployeeSerializer(employees, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = EmployeeSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return JsonResponse(serializer.data, status=status.HTTP_201_CREATED)
    
        return JsonResponse(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    
@api_view(['DELETE'])
def remove_employee(request, employee_id):
    try:
        employee = Employee.objects.get(id=employee_id)
        employee.delete()
        return JsonResponse({'message': 'Employee deleted successfully.'}, status=status.HTTP_200_OK)
    except Employee.DoesNotExist:
        return JsonResponse({'error': 'Employee not found.'}, status=status.HTTP_404_NOT_FOUND)
  
@api_view(["POST"])  
def delete_all(request):
    ids = request.data.get("ids", [])
    if not isinstance(ids, list) or not ids:
        return Response({"error": "Invalid or Empty list"}, status=status.HTTP_400_BAD_REQUEST)
    Employee.objects.filter(id__in=ids).delete()
    return Response({"message": "Employees deleted successfully"}, status=status.HTTP_200_OK)
        

@api_view(['GET'])    
def get_employee_id(request, employee_id):
    try:
        employee = Employee.objects.get(id=employee_id)
        serializer = EmployeeSerializer(employee, many=False)
        return Response(serializer.data, status=status.HTTP_200_OK)
    except Employee.DoesNotExist:
        return Response({'error': 'Employee not found'}, status=status.HTTP_404_NOT_FOUND)
    

@api_view(['PUT'])
def update_employee(request, employee_id):
    try:
        employee = Employee.objects.get(id=employee_id)
    except Employee.DoesNotExist:
        return Response({'error': 'Employee not founf'}, status=status.HTTP_404_NOT_FOUND)
        
    serializer = EmployeeSerializer(employee, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return JsonResponse(serializer.data, status=status.HTTP_200_OK)
        
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def search_list(request):
    search = request.GET.get("search", "")
    
    employees = Employee.objects.all()
    
    if search:
        employees = employees.filter(
            Q(first_name__icontains=search)|
            Q(last_name__icontains=search)|
            Q(email__icontains=search)|
            Q(country__icontains=search)
        )
        
    serializer = EmployeeSerializer(employees, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)
            
    
