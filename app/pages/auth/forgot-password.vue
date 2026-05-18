<script setup lang="ts">
import { ref, reactive } from "vue";
import Input from "~/components/client-dashboard/Input.vue";

definePageMeta({
    middleware: "guest",
});

const { $api } = useNuxtApp();
const toast = useToast();

const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const errors = reactive<Record<string, string[]>>({});

const form = reactive({
    email: "",
});

const handleForgotPassword = async () => {
    isLoading.value = true;
    errorMessage.value = "";
    successMessage.value = "";
    Object.keys(errors).forEach((key) => delete errors[key]);

    try {
        const response = await $api<{ status: string; message: string }>("/password/email", {
            method: "POST",
            body: form,
        });

        if (response.status === 'success') {
            successMessage.value = response.message;
            toast.success("Reset Link Sent", response.message);
        } else {
            errorMessage.value = response.message || "Failed to send reset link.";
            toast.error("Error", errorMessage.value);
        }
    } catch (error: any) {
        const data = error.data || error.response?._data;
        if (error.statusCode === 422 || error.response?.status === 422) {
            if (data?.errors) {
                Object.assign(errors, data.errors);
                toast.error("Validation Error", "Please check your email address.");
            } else {
                errorMessage.value = data?.message || "Validation error.";
                toast.error("Error", errorMessage.value);
            }
        } else {
            errorMessage.value = data?.message || "An error occurred. Please try again.";
            toast.error("System Error", errorMessage.value);
        }
    } finally {
        isLoading.value = false;
    }
};
</script>

<template>
    <div class="w-full h-[91vh] grid place-items-center">
        <div class="bg-secondary-background dark:bg-gray-900 rounded-2xl shadow-2xl p-6 space-y-6 md:min-w-[450px]">
            <h3 class="text-2xl font-medium text-center">Forgot Password</h3>

            <p class="text-sm text-gray-500 text-center">
                Enter your email address and we'll send you a link to reset your password.
            </p>

            <!-- SUCCESS MESSAGE -->
            <div v-if="successMessage"
                class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl relative text-sm text-center">
                {{ successMessage }}
            </div>

            <!-- ERROR MESSAGE -->
            <div v-if="errorMessage"
                class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative text-sm text-center">
                {{ errorMessage }}
            </div>

            <form @submit.prevent="handleForgotPassword" class="space-y-6">
                <Input v-model="form.email" name="email" type="email" placeholder="Enter your email"
                    :error-message="errors.email?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-envelope text-primary"></i>
                    </template>
                </Input>

                <button type="submit" :disabled="isLoading"
                    class="btn-primary w-full rounded-xl py-2.5 flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i v-if="isLoading" class="fa-solid fa-circle-notch fa-spin"></i>
                    {{ isLoading ? "Sending link..." : "Send Reset Link" }}
                </button>
            </form>

            <div class="text-center">
                <NuxtLink to="/auth/login" class="text-primary font-medium">
                    Back to Login
                </NuxtLink>
            </div>
        </div>
    </div>
</template>
