# Graph Report - fixer-backend-a6  (2026-12-22)

## Corpus Check
- 386 files · ~226,515 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 7, .example 3, .conf 1)

## Summary
- 3747 nodes · 10436 edges · 237 communities (105 shown, 132 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 520 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5706f269`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- bookings.service.ts
- technician-onboarding.service.ts
- people.module.ts
- spare-parts.service.ts
- ShopPartHelpController
- package.json
- appliances.service.ts
- app.module.ts
- shop.spec.ts
- appliance.dto.ts
- BookingsService
- settlement.ts
- technician-schedule.ts
- auth.module.ts
- leads.service.ts
- technician-platform.module.ts
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- shop-part-help.service.ts
- @nestjs/swagger
- admin.controller.ts
- visits.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- UsersService
- elasticsearch
- TechnicianOnboardingController
- email.service.ts
- PartOrdersService
- .buildQuote
- JobCompletionService
- ops-queue.service.ts
- GstBreakdownDto
- TechnicianAuthService
- CasePromiseController
- build-shop-api-docx.py
- scripts
- Param
- feedback.service.ts
- elasticsearch
- compilerOptions
- AuthService
- token.service.ts
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- checkout.service.ts
- TechniciansController
- technician-jobs.controller.ts
- branch-scope.guard.ts
- PerformanceSummaryController
- SparePartsService
- scripts/seed-appliances.js
- seed-5000-parts.js
- bookings.service.ts
- create-part-order.dto.ts
- wishlist.dto.ts
- JobSheetService
- steps
- performance-summary.service.ts
- shop.module.ts
- scrape-product-images.ts
- WishlistController
- OpsController
- NotificationsController
- ServiceablePincodesService
- dotenv
- seed-spare-parts-v2.js
- gst.service.ts
- booking.schema.ts
- TechnicianEngineService
- seed-spare-parts.js
- cash-handover.service.ts
- paths.ts
- OffersService
- PartOrdersController
- app.controller.ts
- RecordSettlementPaymentDto
- seed.js
- ref_mongodb
- TechnicianDashboardController
- CartService
- auth.controller.ts
- seed-performance-test-data.ts
- admin.service.ts
- ServicesService
- bill-email.service.ts
- VisitsController
- TechnicianPartRequestOperationDto
- job-sheet-defaults.ts
- inclusive-invoice.ts
- UpdateOrderBillDto
- home-data.integration.spec.ts
- jest
- booking-change-history.ts
- EmailService
- SparePartsController
- fix-spare-part-unit-prices.js
- TechnicianPartRequestsController
- eslint.config.mjs
- settlements.service.ts
- TechnicianProfileController
- CreateShopPartHelpDto
- SettlementsService
- UpdateOpsPendingWorkDto
- nest-cli.json
- seed-services.js
- seed-appliances.js
- EarningsService
- mongoose
- BookingSlotShiftScheduler
- InstallationController
- fixxer-autodeploy.sh
- AddCartItemDto
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- quality-checks.sh
- TechniciansService
- CustomerServiceHistoryService
- seed-settlement-test-data.ts
- TechnicianVerificationService
- @nestjs/schedule
- SearchService
- service-performance-summary.schema.ts
- BookingsController
- .getHome
- UpdateOpsSettingsDto
- .bulkUpload
- EmailPreviewController
- ops-settings.service.ts
- QuoteShopPartHelpDto
- OpsSettingsService
- class-validator
- SubmitFeedbackDto
- SettlementStatus
- cart.schema.ts
- overrides
- UpdateServiceablePincodeDto
- seed-allowed-pincodes.ts
- FeedbackController
- bookings.controller.ts
- CreateSparePartDto
- SettlementAdjustment
- ErpController
- PerformanceSummaryModule
- SettlementsModule

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 174 edges
2. `mongoose` - 156 edges
3. `@nestjs/mongoose` - 152 edges
4. `BookingsService` - 90 edges
5. `BookingDocument` - 62 edges
6. `CurrentTechnician` - 62 edges
7. `Roles()` - 61 edges
8. `Booking` - 60 edges
9. `AdminController` - 58 edges
10. `@nestjs/swagger` - 56 edges

## Surprising Connections (you probably didn't know these)
- `CashHandoverController` --references--> `Roles()`  [EXTRACTED]
  src/money/cash-handover.controller.ts → src/auth/decorators/roles.decorator.ts
- `resolveIstDay()` --calls--> `serviceDayKey()`  [EXTRACTED]
  src/money/cash-handover.service.ts → src/technician-engine/technician-schedule.ts
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `TechnicianPlatformAdminController` --references--> `Roles()`  [EXTRACTED]
  src/technician-platform/admin/technician-platform-admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `makeService()` --calls--> `AdminService`  [EXTRACTED]
  src/admin/admin.service.spec.ts → src/admin/admin.service.ts

## Import Cycles
- None detected.

## Communities (237 total, 132 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.14
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 3 - "bookings.service.ts"
Cohesion: 0.09
Nodes (24): mongodb-memory-server, @nestjs/testing, Booking, BookingDocument, BookingSchema, MapApplianceInput, CustomerAppliance, CustomerApplianceDocument (+16 more)

### Community 4 - "technician-onboarding.service.ts"
Cohesion: 0.15
Nodes (8): OnboardingProgressHelper, OnboardingStatusResponse, AllowedPincode, AllowedPincodeDocument, AllowedPincodeSchema, PaymentOrder, PaymentOrderDocument, PaymentOrderSchema

### Community 5 - "people.module.ts"
Cohesion: 0.07
Nodes (23): PeopleController, PeopleModule, PeopleService, Availability, AvailabilityDocument, AvailabilitySchema, AvailabilityWindow, AvailabilityWindowSchema (+15 more)

### Community 6 - "spare-parts.service.ts"
Cohesion: 0.09
Nodes (21): BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed(), TYPES, VERIFIED_GST_BY_CATEGORY, SearchModule (+13 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (56): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+48 more)

### Community 9 - "appliances.service.ts"
Cohesion: 0.10
Nodes (8): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesController, AppliancesService, ApplianceResponseDto

### Community 10 - "app.module.ts"
Cohesion: 0.07
Nodes (24): AdminModule, AppliancesModule, AuthModule, BookingsModule, CasePromiseModule, CustomerAppliancesModule, ErpModule, FeedbackModule (+16 more)

### Community 11 - "shop.spec.ts"
Cohesion: 0.22
Nodes (14): InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES, money() (+6 more)

### Community 12 - "appliance.dto.ts"
Cohesion: 0.17
Nodes (23): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+15 more)

### Community 13 - "BookingsService"
Cohesion: 0.08
Nodes (9): BookingAuditContext, BookingChangeEventInput, BookingsService, getServiceNow(), isTechOccupyingStatus(), isFixxerStaff(), SlotCheck, slotCheckHasClash() (+1 more)

### Community 14 - "settlement.ts"
Cohesion: 0.10
Nodes (28): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+20 more)

### Community 15 - "technician-schedule.ts"
Cohesion: 0.07
Nodes (38): branchFilter(), CasePromiseDocument, CasePromiseSchema, ErpService, formatIstHm(), istDayRange(), assertNotInPast(), assertValidSlot() (+30 more)

### Community 16 - "auth.module.ts"
Cohesion: 0.13
Nodes (10): passport-jwt@^4.0.1, passport-jwt, AppModule, EmailOtpSession, EmailOtpSessionSchema, JwtStrategy, assertFixxerCodeConfigured(), jwtSecret() (+2 more)

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "technician-platform.module.ts"
Cohesion: 0.12
Nodes (12): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard, TechnicianSparePartsController, OnboardingCallSchema, OnboardingEventSchema (+4 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.10
Nodes (34): assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+26 more)

### Community 21 - "TechnicianPlatformAdminController"
Cohesion: 0.08
Nodes (3): TechnicianAdminService, TechnicianPlatformAdminController, OnboardingAnalyticsService

### Community 22 - "shop-part-help.service.ts"
Cohesion: 0.12
Nodes (7): ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, ShopPartHelpModule, USER_PUBLIC_POPULATE

### Community 23 - "@nestjs/swagger"
Cohesion: 0.26
Nodes (9): @nestjs/common, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH, AuthenticatedBranchRequest (+1 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.13
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "visits.service.ts"
Cohesion: 0.06
Nodes (30): SparePart, SparePartSchema, resolveTechnicianId(), JobSheetSaveBody, PART_INVENTORY_TRANSACTION_TYPES, PartInventoryTransaction, PartInventoryTransactionDocument, PartInventoryTransactionSchema (+22 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+29 more)

### Community 29 - "UsersService"
Cohesion: 0.23
Nodes (3): UserDocument, isDuplicateKey(), UsersService

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "email.service.ts"
Cohesion: 0.14
Nodes (15): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, encodeAddress(), encodeHeader(), Provider (+7 more)

### Community 33 - "PartOrdersService"
Cohesion: 0.10
Nodes (3): isShopInvoicePosted(), isShopOrderCancellable(), PartOrdersService

### Community 34 - ".buildQuote"
Cohesion: 0.08
Nodes (5): CheckoutController, CheckoutService, CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 36 - "ops-queue.service.ts"
Cohesion: 0.16
Nodes (8): OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsThresholds

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.09
Nodes (5): TechnicianAuthController, TechnicianAuthService, OtpService, TokenService, RefreshTokenDocument

### Community 39 - "CasePromiseController"
Cohesion: 0.08
Nodes (4): BranchScopedRequest, CasePromiseController, CasePromiseService, ErpController

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.06
Nodes (31): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+23 more)

### Community 43 - "feedback.service.ts"
Cohesion: 0.17
Nodes (4): UpdateFeedbackFollowUpDto, FEEDBACK_ELIGIBLE_STATUSES, FEEDBACK_FOLLOW_UP_STATUSES, FeedbackFollowUpDocument

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 47 - "token.service.ts"
Cohesion: 0.13
Nodes (8): bcrypt, @nestjs/jwt, bcrypt, mongoose, UserSchema, EmailOtpService, EmailOtpSessionDocument, AuthTokens

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.15
Nodes (20): isImageFile(), listImageFiles(), SEED_JSON, buildSkuIndex(), loadSeedProducts(), slugForSku(), AcStockType, AcStockUploadFile (+12 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildHighlights(), buildProduct(), buildTechnicalDescription(), calcPrice(), coolingBtu(), DATA_JSON (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.12
Nodes (21): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+13 more)

### Community 53 - "checkout.service.ts"
Cohesion: 0.20
Nodes (7): ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 55 - "technician-jobs.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "branch-scope.guard.ts"
Cohesion: 0.24
Nodes (3): @nestjs/core, BRANCH_SCOPE_KEY, BranchScopeGuard

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "SparePartsService"
Cohesion: 0.07
Nodes (31): Appliance, ApplianceDocument, ApplianceSchema, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec (+23 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.12
Nodes (21): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+13 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "bookings.service.ts"
Cohesion: 0.07
Nodes (33): AssignSlotInput, formatSequentialInvoiceNumber(), INVOICE_TEMPLATE_VERSION, invoiceFyCode(), SLOT_END_MINUTES, sealCode(), AWAITING_ASSIGNMENT, buildCustomerPricingSummary() (+25 more)

### Community 62 - "create-part-order.dto.ts"
Cohesion: 0.14
Nodes (4): ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "wishlist.dto.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 65 - "steps"
Cohesion: 0.09
Nodes (22): name, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs (+14 more)

### Community 66 - "performance-summary.service.ts"
Cohesion: 0.17
Nodes (19): supertest, Feedback, FeedbackDocument, FeedbackSchema, ACTIVE_BOOKING_STATUSES, DateWindow, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema (+11 more)

### Community 67 - "shop.module.ts"
Cohesion: 0.14
Nodes (6): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopMaintenanceGuard, ShopSettingsService

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.18
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, normalizeImageUrl(), sleep(), filterAndRankImageUrls(), imageContentKey(), isProductImageUrl() (+13 more)

### Community 72 - "ServiceablePincodesService"
Cohesion: 0.18
Nodes (4): ServiceablePincode, ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesService

### Community 73 - "dotenv"
Cohesion: 0.12
Nodes (9): dotenv@^17.4.2, serviceablePincodes, dotenv, main(), MappingEntry, parseArgs(), PlanRow, validateEntry() (+1 more)

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 75 - "gst.service.ts"
Cohesion: 0.20
Nodes (17): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+9 more)

### Community 76 - "booking.schema.ts"
Cohesion: 0.13
Nodes (24): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+16 more)

### Community 77 - "TechnicianEngineService"
Cohesion: 0.09
Nodes (12): revMatch(), TechnicianEngineService, toHttp(), technicianIdQuery(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService() (+4 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "cash-handover.service.ts"
Cohesion: 0.10
Nodes (11): CashHandoverService, resolveIstDay(), MoneyService, CASH_HANDOVER_STATUSES, CashHandover, CashHandoverDocument, CashHandoverSchema, Receipt (+3 more)

### Community 80 - "paths.ts"
Cohesion: 0.14
Nodes (27): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, MANIFEST_JSON, PIPELINE_ROOT, STOCK_UPLOAD_JSON (+19 more)

### Community 81 - "OffersService"
Cohesion: 0.08
Nodes (3): AdminOffersController, OffersController, OffersService

### Community 84 - "RecordSettlementPaymentDto"
Cohesion: 0.16
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 88 - "CartService"
Cohesion: 0.21
Nodes (3): cartLineId(), CartService, ShopCartDocument

### Community 89 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 92 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 93 - "bill-email.service.ts"
Cohesion: 0.25
Nodes (18): buildInvoicePdf(), inr(), InvoicePdfInput, partWarrantyNote(), appBase(), BookingMailInput, buildAssignmentEmail(), buildBillEmail() (+10 more)

### Community 96 - "TechnicianPartRequestOperationDto"
Cohesion: 0.23
Nodes (8): CashReceiptDto, AdminCreatePartRequestDto, CreateTechnicianPartRequestDto, TechnicianPartRequestHandoverDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, TECHNICIAN_PART_REQUEST_STATUSES

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.27
Nodes (9): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), partsFromVisits() (+1 more)

### Community 98 - "inclusive-invoice.ts"
Cohesion: 0.16
Nodes (12): allocateGrossDiscount(), findStateInAddressText(), FIXXER_SUPPLIER_STATE, GstCaller, inclusiveInvoiceBreakdown(), InclusiveInvoiceLineInput, INDIAN_STATES, InvoiceClassificationType (+4 more)

### Community 100 - "UpdateOrderBillDto"
Cohesion: 0.24
Nodes (3): BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 101 - "home-data.integration.spec.ts"
Cohesion: 0.21
Nodes (9): OfferInput, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience, OfferDocument, OfferSchema, OfferTheme (+1 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking-change-history.ts"
Cohesion: 0.24
Nodes (8): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), omitTechnicianForbiddenBookingFields(), TECHNICIAN_OMIT_BOOKING_FIELDS, presentCompletionBooking()

### Community 105 - "SparePartsController"
Cohesion: 0.14
Nodes (3): CategoryTreeDocument, ModelDocument, SparePartsController

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "settlements.service.ts"
Cohesion: 0.15
Nodes (15): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING (+7 more)

### Community 113 - "SettlementsService"
Cohesion: 0.13
Nodes (3): SettlementsController, isDuplicateKeyError(), SettlementsService

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 121 - "mongoose"
Cohesion: 0.07
Nodes (19): mongoose, @nestjs/mongoose, Notification, NotificationDocument, NotificationSchema, OnboardingCall, OnboardingCallDocument, OnboardingEvent (+11 more)

### Community 127 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 139 - "quality-checks.sh"
Cohesion: 0.53
Nodes (8): changed(), check_commits(), check_format(), check_secrets(), check_tests_hint(), fail(), quality-checks.sh script, warn()

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 156 - "@nestjs/schedule"
Cohesion: 0.19
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 157 - "SearchService"
Cohesion: 0.14
Nodes (5): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, PARTS_INDEX, SearchService, literalSearchRegex()

### Community 159 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (11): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+3 more)

### Community 170 - "ops-settings.service.ts"
Cohesion: 0.36
Nodes (5): DEFAULT_OPS_THRESHOLDS, OPS_SETTINGS_KEY, OpsSettings, OpsSettingsDocument, OpsSettingsSchema

### Community 173 - "class-validator"
Cohesion: 0.15
Nodes (5): class-transformer, class-validator, plainText(), sanitizeContact(), CreateServiceablePincodeDto

### Community 181 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 182 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 184 - "overrides"
Cohesion: 0.50
Nodes (4): overrides, mongodb, multer, proxy-addr

### Community 199 - "FeedbackController"
Cohesion: 0.08
Nodes (3): FeedbackFollowUpQueryDto, FeedbackController, FeedbackService

### Community 200 - "bookings.controller.ts"
Cohesion: 0.43
Nodes (3): BookingAddressDto, BookingProductDetailsDto, CreateBookingDto

### Community 203 - "ErpController"
Cohesion: 0.21
Nodes (3): CashHandoverController, CashHandoverStatus, JobPaymentAdminController

## Knowledge Gaps
- **34 isolated node(s):** `DISPUTED`, `MATCHED`, `PENDING`, `APPROVED`, `CANCELLED` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1136 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **132 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `technician-onboarding.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `appliances.service.ts`, `app.module.ts`, `shop.spec.ts`, `appliance.dto.ts`, `settlement.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-platform.module.ts`, `technician-engine.ts`, `shop-part-help.service.ts`, `admin.controller.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `SearchService`, `@nestjs/schedule`, `email.service.ts`, `ops-queue.service.ts`, `GstBreakdownDto`, `ops-settings.service.ts`, `feedback.service.ts`, `AuthService`, `token.service.ts`, `checkout.service.ts`, `technician-jobs.controller.ts`, `branch-scope.guard.ts`, `SparePartsService`, `bookings.service.ts`, `performance-summary.service.ts`, `shop.module.ts`, `bookings.controller.ts`, `TechnicianEngineService`, `cash-handover.service.ts`, `app.controller.ts`, `auth.controller.ts`, `bill-email.service.ts`, `home-data.integration.spec.ts`, `settlements.service.ts`, `mongoose`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **What connects `DISPUTED`, `MATCHED`, `PENDING` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.14204545454545456 - nodes in this community are weakly interconnected._
- **Why does `mongoose` connect `mongoose` to `bookings.service.ts`, `technician-onboarding.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `appliances.service.ts`, `shop.spec.ts`, `appliance.dto.ts`, `TechniciansService`, `settlement.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-platform.module.ts`, `shop-part-help.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `service-performance-summary.schema.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `feedback.service.ts`, `token.service.ts`, `seed-appliances.ts`, `checkout.service.ts`, `cart.schema.ts`, `branch-scope.guard.ts`, `SparePartsService`, `seed-allowed-pincodes.ts`, `seed-5000-parts.js`, `bookings.service.ts`, `scripts/seed-appliances.js`, `performance-summary.service.ts`, `shop.module.ts`, `ServiceablePincodesService`, `dotenv`, `seed-spare-parts-v2.js`, `booking.schema.ts`, `TechnicianEngineService`, `seed-spare-parts.js`, `cash-handover.service.ts`, `seed.js`, `bill-email.service.ts`, `home-data.integration.spec.ts`, `booking-change-history.ts`, `fix-spare-part-unit-prices.js`, `settlements.service.ts`, `seed-services.js`, `seed-appliances.js`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0922715251248898 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `mongoose` to `bookings.service.ts`, `technician-onboarding.service.ts`, `people.module.ts`, `spare-parts.service.ts`, `package.json`, `appliances.service.ts`, `app.module.ts`, `shop.spec.ts`, `appliance.dto.ts`, `settlement.ts`, `technician-schedule.ts`, `auth.module.ts`, `leads.service.ts`, `technician-platform.module.ts`, `shop-part-help.service.ts`, `visits.service.ts`, `dependencies`, `UsersService`, `service-performance-summary.schema.ts`, `ops-queue.service.ts`, `ops-settings.service.ts`, `feedback.service.ts`, `token.service.ts`, `checkout.service.ts`, `cart.schema.ts`, `SparePartsService`, `bookings.service.ts`, `performance-summary.service.ts`, `shop.module.ts`, `ServiceablePincodesService`, `booking.schema.ts`, `TechnicianEngineService`, `cash-handover.service.ts`, `bill-email.service.ts`, `home-data.integration.spec.ts`, `settlements.service.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `technician-onboarding.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14619883040935672 - nodes in this community are weakly interconnected._