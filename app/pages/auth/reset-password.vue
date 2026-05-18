<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import Input from "~/components/client-dashboard/Input.vue";

definePageMeta({
    middleware: "guest",
});

const { $api } = useNuxtApp();
const toast = useToast();
const route = useRoute();

const isLoading = ref(false);
const showPassword = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const errors = reactive<Record<string, string[]>>({});

const form = reactive({
    token: "",
    email: "",
    password: "",
    password_confirmation: "",
});

onMounted(() => {
    form.token = (route.query.token as string) || "";
    form.email = (route.query.email as string) || "";

    if (!form.token || !form.email) {
        errorMessage.value = "Invalid reset link. Please request a new one.";
        toast.warning("Invalid Link", errorMessage.value);
    }
});

const handleResetPassword = async () => {
    isLoading.value = true;
    errorMessage.value = "";
    successMessage.value = "";
    Object.keys(errors).forEach((key) => delete errors[key]);

    try {
        const response = await $api<{ status: string; message: string }>("/password/reset", {
            method: "POST",
            body: form,
        });

        if (response.status === 'success') {
            successMessage.value = response.message + " Redirecting to login...";
            toast.success("Password Reset", "Your password has been updated. Redirecting to login...");
            setTimeout(() => {
                navigateTo("/auth/login");
            }, 3000);
        } else {
            errorMessage.value = response.message || "Failed to reset password.";
            toast.error("Error", errorMessage.value);
        }
    } catch (error: any) {
        const data = error.data || error.response?._data;
        if (error.statusCode === 422 || error.response?.status === 422) {
            if (data?.errors) {
                Object.assign(errors, data.errors);
                toast.error("Validation Error", "Please check the requirements.");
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
            <h3 class="text-2xl font-medium text-center">Set New Password</h3>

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

            <form v-if="!successMessage && form.token" @submit.prevent="handleResetPassword" class="space-y-4">
                <!-- PASSWORD -->
                <Input v-model="form.password" name="password" :type="showPassword ? 'text' : 'password'"
                    placeholder="New Password" :error-message="errors.password?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-lock text-primary"></i>
                    </template>
                    <template #right>
                        <i :class="['fa-solid cursor-pointer', showPassword ? 'fa-eye-slash text-primary' : 'fa-eye text-gray-400']"
                            @click="showPassword = !showPassword" />
                    </template>
                </Input>

                <!-- CONFIRM PASSWORD -->
                <Input v-model="form.password_confirmation" name="password_confirmation"
                    :type="showPassword ? 'text' : 'password'" placeholder="Confirm New Password"
                    :error-message="errors.password_confirmation?.[0]" required>
                    <template #left>
                        <i class="fa-solid fa-lock text-primary"></i>
                    </template>
                </Input>

                <button type="submit" :disabled="isLoading"
                    class="btn-primary w-full rounded-xl py-2.5 flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed">
                    <i v-if="isLoading" class="fa-solid fa-circle-notch fa-spin"></i>
                    {{ isLoading ? "Resetting..." : "Reset Password" }}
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
