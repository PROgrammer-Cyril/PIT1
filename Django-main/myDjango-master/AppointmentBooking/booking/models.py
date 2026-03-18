from django.db import models


class Doctor(models.Model):
    doctor_fullname = models.CharField(max_length=255)
    medical_specialties = models.CharField(max_length=255)
    contact_number = models.CharField(
        max_length=20,
        null=True,
        blank=True
    )

    def __str__(self):
        return self.doctor_fullname


class Patient(models.Model):
    patient_fullname = models.CharField(max_length=255)
    age = models.IntegerField()
    patient_contact_no = models.CharField(max_length=20)

    def __str__(self):
        return self.patient_fullname


class Appointment(models.Model):
    date = models.DateField()
    time = models.TimeField()
    location = models.CharField(max_length=255)

    doctor = models.ForeignKey(
        Doctor,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    patient = models.ForeignKey(
        Patient,
        on_delete=models.CASCADE,
        related_name="appointments"
    )

    def __str__(self):
        return f"{self.patient} appt with {self.doctor}"
