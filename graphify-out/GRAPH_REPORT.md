# Graph Report - fixer-backend  (2026-11-29)

## Corpus Check
- 342 files · ~187,978 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 5, .example 3, .conf 1)

## Summary
- 3442 nodes · 9388 edges · 150 communities (97 shown, 53 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 490 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7f26db35`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminController
- AuthController
- appliance.dto.ts
- bookings.service.ts
- BookingDocument
- ops.module.ts
- @nestjs/mongoose
- ShopPartHelpController
- package.json
- BookingsService
- appliances.service.ts
- TechniciansService
- app.module.ts
- TechnicianEngineService
- FeedbackService
- technician-schedule.ts
- technician-auth.service.ts
- leads.service.ts
- @nestjs/mongoose
- technician-engine.ts
- TechnicianPartRequestsService
- TechnicianPlatformAdminController
- class-validator
- @nestjs/swagger
- admin.controller.ts
- performance-summary.service.ts
- CustomerAppliancesService
- CurrentTechnician
- dependencies
- SettlementsController
- elasticsearch
- TechnicianOnboardingService
- ServicesService
- recalc-technician-earnings.ts
- CheckoutService
- JobCompletionService
- ShopProductType
- GstBreakdownDto
- TechnicianAuthService
- JobSheetService
- build-shop-api-docx.py
- scripts
- PartOrdersService
- technician-platform.module.ts
- elasticsearch
- compilerOptions
- ShopSettingsService
- steps
- upload-to-cloudinary.ts
- seed-appliances.ts
- fixxer-release.sh
- verify-images.ts
- CartController
- InstallationController
- SparePartsController
- technician-onboarding.controller.ts
- gst.engine.ts
- PerformanceSummaryController
- steps
- scripts/seed-appliances.js
- seed-5000-parts.js
- customer-booking.helpers.ts
- CreatePartOrderDto
- cart.service.ts
- CartService
- RecordSettlementPaymentDto
- AppliancesController
- shop.spec.ts
- scrape-product-images.ts
- WishlistController
- OnboardingAnalyticsService
- NotificationsController
- ServiceablePincode
- dotenv
- seed-spare-parts-v2.js
- admin.service.ts
- PartOrdersController
- .update
- seed-spare-parts.js
- bill-email.service.ts
- upload-to-cloudinary.ts
- EarningsController
- wishlist.controller.ts
- AuthService
- BookingsController
- seed.js
- ref_mongodb
- TechnicianDashboardController
- TechnicianVerificationService
- VisitsController
- seed-performance-test-data.ts
- part-order.schema.ts
- SparePartsService
- AddCartItemDto
- TechnicianSparePartsController
- app.controller.ts
- fixxer-code.ts
- job-sheet-defaults.ts
- part-orders.service.ts
- SearchService
- OffersService
- jest
- booking.schema.ts
- technician-jobs.controller.ts
- auth.controller.ts
- fix-spare-part-unit-prices.js
- ShopService
- eslint.config.mjs
- @nestjs/schedule
- settlement.ts
- settlements.service.ts
- cart.schema.ts
- booking-change-history.ts
- SettlementsService
- nest-cli.json
- search.module.ts
- seed-services.js
- seed-appliances.js
- service-performance-summary.schema.ts
- bookings.controller.ts
- CreateCheckoutDto
- technician-auth.service.ts
- CreateShopPartHelpDto
- SettlementStatus
- CustomerServiceHistoryService
- fixxer-autodeploy.sh
- seed-allowed-pincodes.ts
- backup-mongo.sh
- deploy.sh
- install-autodeploy.sh
- seed-fresh.sh
- setup-ec2.sh
- serviceable-pincodes.module.ts
- UpdateOpsPendingWorkDto
- OnboardingProgressHelper
- BookingSlotShiftScheduler
- CreateSparePartDto
- QuoteShopPartHelpDto
- TechniciansService
- SettlementAdjustment
- seed-settlement-test-data.ts
- jwt.strategy.ts
- PerformanceSummaryModule
- SettlementsModule
- .create
- .bulkUpload

## God Nodes (most connected - your core abstractions)
1. `@nestjs/common` - 155 edges
2. `@nestjs/mongoose` - 135 edges
3. `mongoose` - 132 edges
4. `BookingsService` - 84 edges
5. `CurrentTechnician` - 62 edges
6. `AdminController` - 57 edges
7. `BookingDocument` - 55 edges
8. `Booking` - 52 edges
9. `TechniciansService` - 52 edges
10. `@nestjs/swagger` - 51 edges

## Surprising Connections (you probably didn't know these)
- `AdminController` --references--> `Roles()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/auth/decorators/roles.decorator.ts
- `toSlot()` --calls--> `assertValidSlot()`  [EXTRACTED]
  src/admin/admin.controller.ts → src/technician-engine/technician-schedule.ts
- `EmailPreviewController` --references--> `Roles()`  [EXTRACTED]
  src/bookings/email-preview.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminApplianceMappingsController` --references--> `Roles()`  [EXTRACTED]
  src/customer-appliances/customer-appliances.controller.ts → src/auth/decorators/roles.decorator.ts
- `AdminOffersController` --references--> `Roles()`  [EXTRACTED]
  src/offers/offers.controller.ts → src/auth/decorators/roles.decorator.ts

## Import Cycles
- None detected.

## Communities (150 total, 53 thin omitted)

### Community 0 - "AdminController"
Cohesion: 0.12
Nodes (3): AdminController, parseServiceDay(), toSlot()

### Community 2 - "appliance.dto.ts"
Cohesion: 0.20
Nodes (16): CatalogApplianceQueryDto, CreateApplianceDto, DESCRIPTION_SECTION_TYPES, DescriptionFeatureDto, DescriptionSectionDto, DescriptionSectionTypeDto, DimensionDto, FilterApplianceDto (+8 more)

### Community 3 - "bookings.service.ts"
Cohesion: 0.08
Nodes (22): mongodb-memory-server, @nestjs/testing, AssignSlotInput, SLOT_END_MINUTES, BookingDocument, GstService, ServiceablePincodesService, Service (+14 more)

### Community 4 - "BookingDocument"
Cohesion: 0.06
Nodes (11): partsFromVisits(), resolveTechnicianId(), technicianIdQuery(), SELF_PART_PLATFORM_FEE, JOB_PAYOUT_TYPES, JobSheetSaveBody, PartInventoryTransactionDocument, SparePartUsageDocument (+3 more)

### Community 5 - "ops.module.ts"
Cohesion: 0.09
Nodes (14): OpsQueueScheduler, formatAge(), NEXT_ACTION, OpsOverdueRow, OpsPendingReason, OpsQueueService, REASON_PRIORITY, OpsSettingsService (+6 more)

### Community 6 - "@nestjs/mongoose"
Cohesion: 0.06
Nodes (42): mongoose, ApplianceSchema, PartOrderSchema, BRANDS, buildAppliances(), buildParts(), CATEGORIES, seed() (+34 more)

### Community 8 - "package.json"
Cohesion: 0.05
Nodes (60): author, description, devDependencies, eslint@^9.18.0, eslint-config-prettier@^10.0.1, @eslint/eslintrc@^3.2.0, jest@^30.0.0, mongodb-memory-server@^11.2.0 (+52 more)

### Community 9 - "BookingsService"
Cohesion: 0.11
Nodes (6): BookingAuditContext, BookingChangeEventInput, BookingsService, isTechOccupyingStatus(), isFixxerStaff(), slotCheckHasClash()

### Community 10 - "appliances.service.ts"
Cohesion: 0.14
Nodes (8): APPLIANCE_CATEGORIES, APPLIANCE_TYPE_ALIASES, ApplianceCategory, assertApplianceCategory(), resolveApplianceCategory(), AppliancesService, ApplianceResponseDto, ApplianceDocument

### Community 12 - "app.module.ts"
Cohesion: 0.09
Nodes (13): AdminModule, AppModule, AppliancesModule, FeedbackModule, GstModule, OffersModule, OpsModule, PartOrdersModule (+5 more)

### Community 13 - "TechnicianEngineService"
Cohesion: 0.08
Nodes (11): omitTechnicianForbiddenBookingFields(), TechnicianEngineService, toHttp(), categoriesForServiceSlug(), SERVICE_SLUG_TO_CATEGORIES, technicianOffersCategories(), buildJobsService(), buildProfile() (+3 more)

### Community 14 - "FeedbackService"
Cohesion: 0.05
Nodes (5): FeedbackFollowUpQueryDto, SubmitFeedbackDto, UpdateFeedbackFollowUpDto, FeedbackController, FeedbackService

### Community 15 - "technician-schedule.ts"
Cohesion: 0.09
Nodes (36): liveJobQuery(), TERMINAL_BOOKING_STATUSES, assertNotInPast(), assertValidSlot(), cascade(), describeSlotClash(), formatServiceTime(), freeSlots() (+28 more)

### Community 16 - "technician-auth.service.ts"
Cohesion: 0.13
Nodes (7): @nestjs/jwt, EmailOtpService, EmailOtpSession, EmailOtpSessionDocument, EmailOtpSessionSchema, LocalStrategy, UsersModule

### Community 17 - "leads.service.ts"
Cohesion: 0.06
Nodes (16): CreateLeadDto, LeadsController, LeadsModule, LeadsService, Lead, LeadDocument, LeadSchema, LeadStatus (+8 more)

### Community 18 - "@nestjs/mongoose"
Cohesion: 0.13
Nodes (19): @nestjs/mongoose, Booking, BookingSchema, MapApplianceInput, CustomerAppliance, CustomerApplianceDocument, CustomerApplianceSchema, FEEDBACK_ELIGIBLE_STATUSES (+11 more)

### Community 19 - "technician-engine.ts"
Cohesion: 0.11
Nodes (33): assertAssignableTechnician(), assertAssignmentAccepted(), assertAvailabilityStatus(), assertBookingAssignable(), assertBookingStatusTransition(), assertCanAcceptAssignment(), assertCanClaimJob(), assertCanEditJobSheet() (+25 more)

### Community 20 - "TechnicianPartRequestsService"
Cohesion: 0.06
Nodes (10): TechnicianPartRequestsController, CreateTechnicianPartRequestDto, TechnicianPartRequestListQueryDto, TechnicianPartRequestOperationDto, TechnicianPartRequestReasonDto, TechnicianPartRequestReturnDto, AdminPartRequestsController, TECHNICIAN_PART_REQUEST_STATUSES (+2 more)

### Community 22 - "class-validator"
Cohesion: 0.11
Nodes (6): class-transformer, class-validator, FEEDBACK_FOLLOW_UP_STATUSES, BillLineItemDto, InvoiceSoldByDto, UpdateOrderBillDto

### Community 23 - "@nestjs/swagger"
Cohesion: 0.22
Nodes (10): @nestjs/common, @nestjs/core, @nestjs/passport, @nestjs/swagger, Roles(), ROLES_KEY, RolesGuard, JWT_AUTH (+2 more)

### Community 24 - "admin.controller.ts"
Cohesion: 0.12
Nodes (26): ActiveBodyDto, ArrivalDto, AssignTechnicianDto, AvailabilityDto, BookingIdDto, BookingSlotDto, BookingStatusDto, FixxerCodeDto (+18 more)

### Community 25 - "performance-summary.service.ts"
Cohesion: 0.16
Nodes (19): supertest, Feedback, FeedbackDocument, FeedbackSchema, ACTIVE_BOOKING_STATUSES, DateWindow, ServicePerformanceSummaryDocument, ServicePerformanceSummarySchema (+11 more)

### Community 26 - "CustomerAppliancesService"
Cohesion: 0.12
Nodes (3): AdminApplianceMappingsController, CustomerAppliancesController, CustomerAppliancesService

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (37): dependencies, axios@^1.16.1, @azure/communication-email@^1.1.0, bcrypt@^6.0.0, class-transformer@^0.5.1, class-validator@^0.15.1, cloudinary@^2.10.0, csv-parser@^3.2.0 (+29 more)

### Community 30 - "elasticsearch"
Cohesion: 0.07
Nodes (32): container_name, environment, healthcheck, image, logging, ports, profiles, restart (+24 more)

### Community 32 - "ServicesService"
Cohesion: 0.10
Nodes (4): CreateServiceDto, ServiceSubCategoryDto, ServicesController, ServicesService

### Community 33 - "recalc-technician-earnings.ts"
Cohesion: 0.26
Nodes (13): adapt(), rootParentId(), usagesForBooking(), idStr(), isOidHex(), isPaidBooking(), isWarrantyClaim(), originalCoveredAt() (+5 more)

### Community 35 - "JobCompletionService"
Cohesion: 0.14
Nodes (3): JobCompletionController, JobCompletionService, presentCompletionBooking()

### Community 36 - "ShopProductType"
Cohesion: 0.16
Nodes (8): InstallationService, ShopWishlist, ShopWishlistDocument, ShopWishlistItem, ShopWishlistItemSchema, ShopWishlistSchema, ShopProductType, WishlistService

### Community 37 - "GstBreakdownDto"
Cohesion: 0.12
Nodes (4): GstController, GstBreakdownDto, GstExtractDto, GstLineDto

### Community 38 - "TechnicianAuthService"
Cohesion: 0.11
Nodes (4): TechnicianAuthController, TechnicianAuthService, TokenService, RefreshTokenDocument

### Community 40 - "build-shop-api-docx.py"
Cohesion: 0.16
Nodes (18): add_bottom_border(), add_code_block(), add_footer(), add_html_table(), add_method_heading(), add_rich_paragraph(), walk(), configure_styles() (+10 more)

### Community 41 - "scripts"
Cohesion: 0.07
Nodes (28): scripts, ac:merge, ac:pipeline, ac:scrape, ac:seed, ac:upload, ac:verify, build (+20 more)

### Community 42 - "PartOrdersService"
Cohesion: 0.10
Nodes (4): isShopOrderCancellable(), PartOrdersService, PartOrder, PartOrderDocument

### Community 43 - "technician-platform.module.ts"
Cohesion: 0.05
Nodes (36): AuthModule, BookingsModule, CustomerAppliancesModule, TechnicianEngineModule, JOINING_FEE_AMOUNT, ONBOARDING_CALL_COST, ONBOARDING_EVENTS, PAYMENT_GATEWAY (+28 more)

### Community 44 - "elasticsearch"
Cohesion: 0.09
Nodes (25): container_name, driver, environment, healthcheck, image, ports, volumes, interval (+17 more)

### Community 45 - "compilerOptions"
Cohesion: 0.08
Nodes (24): exclude, extends, compilerOptions, allowSyntheticDefaultImports, baseUrl, declaration, emitDecoratorMetadata, esModuleInterop (+16 more)

### Community 46 - "ShopSettingsService"
Cohesion: 0.14
Nodes (5): SHOP_SETTINGS_KEY, ShopSettings, ShopSettingsDocument, ShopSettingsSchema, ShopSettingsService

### Community 47 - "steps"
Cohesion: 0.09
Nodes (22): env, runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, NEXT_PUBLIC_API_URL (+14 more)

### Community 48 - "upload-to-cloudinary.ts"
Cohesion: 0.13
Nodes (19): MANIFEST_JSON, SEED_JSON, buildSkuIndex(), loadSeedProducts(), AcStockType, AcStockUploadFile, AcStockUploadItem, CloudinaryManifest (+11 more)

### Community 49 - "seed-appliances.ts"
Cohesion: 0.15
Nodes (22): applyPricing(), buildDescriptionSections(), buildTechnicalDescription(), coolingBtu(), DATA_JSON, DescriptionSection, DescriptionSectionType, loadProducts() (+14 more)

### Community 50 - "fixxer-release.sh"
Cohesion: 0.22
Nodes (21): build_release(), current_release(), data_services(), deploy_app(), die(), HEALTH, health_check(), list_app() (+13 more)

### Community 51 - "verify-images.ts"
Cohesion: 0.13
Nodes (20): fileSha256(), ImageDimensions, ImageValidationOptions, ImageValidationResult, readDimensionsFromBuffer(), readImageDimensions(), validateImageFile(), buildVerifyReport() (+12 more)

### Community 55 - "technician-onboarding.controller.ts"
Cohesion: 0.15
Nodes (8): paymentWebhookSecret(), webhookSecretMatches(), JobCompletionBodyDto, MapSerialDto, OnboardingCallDto, OnboardingEventDto, ReturnInventoryPartDto, UploadVerificationDocumentDto

### Community 56 - "gst.engine.ts"
Cohesion: 0.19
Nodes (20): applyExclusiveTax(), breakdownInvoice(), breakdownLine(), extractInclusiveTax(), roundMoney(), splitTaxComponents(), FIXXER_AC_SERVICE_SAC, FIXXER_SERVICE_GST_PERCENT (+12 more)

### Community 57 - "PerformanceSummaryController"
Cohesion: 0.08
Nodes (8): PerformanceSummaryController, PerformanceSummaryQueryDto, businessDateFromInstant(), isDuplicateKeyError(), parseBusinessDate(), PerformanceSummaryService, previousBusinessDate(), windowForBusinessDate()

### Community 58 - "steps"
Cohesion: 0.10
Nodes (19): runs-on, steps, timeout-minutes, concurrency, cancel-in-progress, group, jobs, build (+11 more)

### Community 59 - "scripts/seed-appliances.js"
Cohesion: 0.20
Nodes (15): buildDescription(), envPath, fs, buildHighlights(), buildProduct(), calcPrice(), main(), parseTon() (+7 more)

### Community 60 - "seed-5000-parts.js"
Cohesion: 0.14
Nodes (19): APPLIANCE_TYPES, BRANDS, COMMON_PART_CATEGORIES, generateDescription(), generateName(), generatePartNumber(), generatePrice(), generateSKU() (+11 more)

### Community 61 - "customer-booking.helpers.ts"
Cohesion: 0.16
Nodes (13): AWAITING_ASSIGNMENT, buildCustomerPricingSummary(), CUSTOMER_STATUS_STEPS, CustomerPricingSummary, CustomerStatusTone, CustomerStatusView, getCustomerStatusView(), pickUpcomingVisitSchedule() (+5 more)

### Community 62 - "CreatePartOrderDto"
Cohesion: 0.13
Nodes (6): plainText(), sanitizeContact(), ApplianceOrderItemDto, ContactDataDto, CreatePartOrderDto, OrderItemDto

### Community 63 - "cart.service.ts"
Cohesion: 0.20
Nodes (15): cartLineId(), InstallationOption, applianceToShopCard(), applyDiscount(), DELIVERY_CHARGE_RUPEES, discountPercent(), formatBrand(), INSTALLATION_CHARGES (+7 more)

### Community 65 - "RecordSettlementPaymentDto"
Cohesion: 0.15
Nodes (10): SettlementReconciliationStatus, DISPUTED, MATCHED, PENDING, AddSettlementAdjustmentDto, MarkSettlementPayableDto, PrepareSettlementsDto, ReconcileSettlementDto (+2 more)

### Community 67 - "shop.spec.ts"
Cohesion: 0.09
Nodes (19): Appliance, DESCRIPTION_SECTION_TYPES, DescriptionFeature, DescriptionSection, DescriptionSectionType, DimensionSpec, Highlight, PerformanceSpecs (+11 more)

### Community 68 - "scrape-product-images.ts"
Cohesion: 0.17
Nodes (21): downloadImage(), extFromUrl(), IMAGE_EXT, isImageFile(), listImageFiles(), normalizeImageUrl(), sleep(), filterAndRankImageUrls() (+13 more)

### Community 73 - "dotenv"
Cohesion: 0.20
Nodes (4): dotenv@^17.4.2, serviceablePincodes, dotenv, NON_OCCUPYING

### Community 74 - "seed-spare-parts-v2.js"
Cohesion: 0.12
Nodes (17): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, brands, BrandSchema, CategoryTree, CategoryTreeSchema (+9 more)

### Community 78 - "seed-spare-parts.js"
Cohesion: 0.12
Nodes (15): ApplianceType, applianceTypes, ApplianceTypeSchema, Brand, BrandSchema, brandsData, CategoryTree, CategoryTreeSchema (+7 more)

### Community 79 - "bill-email.service.ts"
Cohesion: 0.05
Nodes (36): RFC-2047, AzureEmailService, buildMimeMessage(), EmailAttachment, EmailMessage, EmailService, encodeAddress(), encodeHeader() (+28 more)

### Community 80 - "upload-to-cloudinary.ts"
Cohesion: 0.15
Nodes (29): getArg(), getArgNumber(), parseArgs(), ENV_PATH, IMAGES_ROOT, PIPELINE_ROOT, skuImageDir(), STOCK_UPLOAD_JSON (+21 more)

### Community 82 - "wishlist.controller.ts"
Cohesion: 0.27
Nodes (4): AddWishlistItemDto, SoftWishlistSnapshotDto, WishlistItemIdParams, WishlistItemRefDto

### Community 83 - "AuthService"
Cohesion: 0.16
Nodes (4): google-auth-library@^11.1.0, google-auth-library, AuthService, UsersService

### Community 85 - "seed.js"
Cohesion: 0.17
Nodes (14): exceljs@^4.4.0, exceljs, cleanAndTransformRow(), COLUMN_MAP, defaultFilePath, excelCellValue(), ExcelJS, fs (+6 more)

### Community 86 - "ref_mongodb"
Cohesion: 0.12
Nodes (11): client, main(), { MongoClient }, windowForBusinessDate(), client, main(), { MongoClient }, windowForBusinessDate() (+3 more)

### Community 90 - "seed-performance-test-data.ts"
Cohesion: 0.14
Nodes (17): BookingDoc, EarningDoc, EXPECTED_REPORT, ExpectedMetrics, FeedbackDoc, generateDayData(), main(), randEl() (+9 more)

### Community 91 - "part-order.schema.ts"
Cohesion: 0.26
Nodes (10): ApplianceOrderItem, ApplianceOrderItemSchema, BillLineItem, BillLineItemSchema, InvoiceSoldBy, InvoiceSoldBySchema, OrderInvoiceData, OrderInvoiceDataSchema (+2 more)

### Community 93 - "AddCartItemDto"
Cohesion: 0.27
Nodes (3): AddCartItemDto, ApplyCouponDto, UpdateCartItemDto

### Community 96 - "fixxer-code.ts"
Cohesion: 0.27
Nodes (10): sealCode(), assertFixxerCodeConfigured(), decryptFixxerCode(), encryptionKey(), FixxerCodeFields, fixxerCodeKey(), fixxerCodesMatch(), issueFixxerCode() (+2 more)

### Community 97 - "job-sheet-defaults.ts"
Cohesion: 0.33
Nodes (8): addMonths(), blank(), buildJobSheetDefaults(), formatDate(), isGeneratedWarrantyDesc(), JobSheetPart, partLabel(), VISIT_CATEGORY

### Community 98 - "part-orders.service.ts"
Cohesion: 0.13
Nodes (6): ShopPartHelpQueryDto, SHOP_PART_HELP_STATUSES, ShopPartHelpRequest, ShopPartHelpRequestDocument, ShopPartHelpRequestSchema, USER_PUBLIC_POPULATE

### Community 101 - "OffersService"
Cohesion: 0.06
Nodes (12): AdminOffersController, OffersController, OfferInput, OffersService, Offer, OFFER_AUDIENCES, OFFER_THEMES, OfferAudience (+4 more)

### Community 102 - "jest"
Cohesion: 0.22
Nodes (9): jest, collectCoverageFrom, coverageDirectory, moduleFileExtensions, rootDir, testEnvironment, testRegex, transform (+1 more)

### Community 103 - "booking.schema.ts"
Cohesion: 0.14
Nodes (22): AdditionalCharge, AdditionalChargeSchema, AddressData, AddressDataSchema, BOOKING_CHANGE_ACTOR_ROLES, BookingChangeHistoryEntry, BookingChangeHistoryEntrySchema, GpsLocation (+14 more)

### Community 104 - "technician-jobs.controller.ts"
Cohesion: 0.28
Nodes (5): PaymentMethodDto, CurrentUser, RequireActiveTechnician(), REQUIRE_ACTIVE_KEY, TechnicianGuard

### Community 105 - "auth.controller.ts"
Cohesion: 0.28
Nodes (8): AuthTokenResponseDto, GoogleLoginDto, LoginDto, QuickLoginDto, RegisterDto, SendEmailOtpDto, VerifyEmailOtpDto, QuickLoginRateLimitGuard

### Community 106 - "fix-spare-part-unit-prices.js"
Cohesion: 0.27
Nodes (8): BRAND_LABEL, brandLabel(), CATEGORY_PART_NAMES, mongoose, pick(), run(), UNIT_PRICE_RUPEES, unitPaise()

### Community 108 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (8): @eslint/js@^9.18.0, eslint-plugin-prettier@^5.2.2, globals@^17.0.0, typescript-eslint@^8.20.0, @eslint/js, eslint-plugin-prettier, globals, typescript-eslint

### Community 109 - "@nestjs/schedule"
Cohesion: 0.21
Nodes (4): @nestjs/schedule@^6.1.3, @nestjs/schedule, PerformanceSummaryScheduler, SettlementScheduler

### Community 110 - "settlement.ts"
Cohesion: 0.23
Nodes (10): INVENTORY_PART_COMMISSION_RATE, collectPartsFromVisits(), computeTechnicianSettlement(), earningDisplayLabel(), isSelfSourcedPart(), partLineAmount(), roundMoney(), SettlementPart (+2 more)

### Community 111 - "settlements.service.ts"
Cohesion: 0.15
Nodes (15): SettlementItemClaimStatus, CLAIMED, FINALIZED, RELEASED, SettlementPaymentStatus, FAILED, NOT_INITIATED, PENDING (+7 more)

### Community 112 - "cart.schema.ts"
Cohesion: 0.33
Nodes (6): ShopCart, ShopCartCoupon, ShopCartCouponSchema, ShopCartItem, ShopCartItemSchema, ShopCartSchema

### Community 113 - "booking-change-history.ts"
Cohesion: 0.28
Nodes (6): BOOKING_AUDIT_FIELDS, BookingAuditActorRole, BookingAuditField, buildChangeEvent(), normalizeAuditValue(), TECHNICIAN_OMIT_BOOKING_FIELDS

### Community 115 - "nest-cli.json"
Cohesion: 0.29
Nodes (6): collection, compilerOptions, deleteOutDir, plugins, $schema, sourceRoot

### Community 116 - "search.module.ts"
Cohesion: 0.33
Nodes (4): @nestjs/elasticsearch@^11.1.0, @nestjs/elasticsearch, SearchModule, PARTS_INDEX

### Community 117 - "seed-services.js"
Cohesion: 0.29
Nodes (5): mongoose, Service, SERVICES_DATA, ServiceSchema, SubCategorySchema

### Community 118 - "seed-appliances.js"
Cohesion: 0.33
Nodes (4): Appliance, applianceSchema, godrejACs, mongoose

### Community 119 - "service-performance-summary.schema.ts"
Cohesion: 0.21
Nodes (11): PerformanceSummaryGenerationStatus, COMPLETED, FAILED, PREPARING, ServicePerformanceBreakdown, ServicePerformanceBreakdownSchema, ServicePerformanceMetricBreakdown, ServicePerformanceMetricBreakdownSchema (+3 more)

### Community 121 - "CreateCheckoutDto"
Cohesion: 0.29
Nodes (3): CheckoutQuoteDto, CreateCheckoutDto, InstallationOptionsQueryDto

### Community 122 - "technician-auth.service.ts"
Cohesion: 0.13
Nodes (8): bcrypt, bcrypt, mongoose, UserSchema, OtpService, AuthTokens, OtpSessionDocument, isDuplicateKey()

### Community 124 - "SettlementStatus"
Cohesion: 0.20
Nodes (10): SettlementStatus, APPROVED, CANCELLED, PAID, PAYABLE, PREPARATION_FAILED, PREPARED, PREPARING (+2 more)

### Community 135 - "serviceable-pincodes.module.ts"
Cohesion: 0.29
Nodes (3): ServiceablePincodeDocument, ServiceablePincodeSchema, ServiceablePincodesModule

### Community 136 - "UpdateOpsPendingWorkDto"
Cohesion: 0.07
Nodes (4): OPS_PENDING_REASONS, UpdateOpsPendingWorkDto, UpdateOpsSettingsDto, OpsController

### Community 141 - "TechniciansService"
Cohesion: 0.09
Nodes (4): activeJobQuery(), TechnicianAdminService, build(), TechniciansService

### Community 143 - "seed-settlement-test-data.ts"
Cohesion: 0.36
Nodes (9): EarningDoc, main(), parseBusinessDate(), randEl(), randInt(), runCleanup(), runSeed(), TechDoc (+1 more)

### Community 144 - "jwt.strategy.ts"
Cohesion: 0.36
Nodes (4): JwtStrategy, jwtSecret(), setupSwagger(), bootstrap()

### Community 149 - ".create"
Cohesion: 0.36
Nodes (3): getServiceNow(), assertValidCalendarDate(), isValidCalendarDate()

### Community 151 - ".bulkUpload"
Cohesion: 0.12
Nodes (3): csv, excelCellValue(), CreateServiceablePincodeDto

## Knowledge Gaps
- **34 isolated node(s):** `FIXXER_LOCKED`, `REPO`, `PM2N`, `HEALTH`, `RFC-2047` (+29 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1022 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `BookingDocument`, `ops.module.ts`, `serviceable-pincodes.module.ts`, `package.json`, `appliances.service.ts`, `TechnicianEngineService`, `TechniciansService`, `technician-schedule.ts`, `technician-auth.service.ts`, `leads.service.ts`, `@nestjs/mongoose`, `performance-summary.service.ts`, `dependencies`, `recalc-technician-earnings.ts`, `ShopProductType`, `technician-platform.module.ts`, `ShopSettingsService`, `seed-appliances.ts`, `gst.engine.ts`, `seed-5000-parts.js`, `cart.service.ts`, `shop.spec.ts`, `dotenv`, `seed-spare-parts-v2.js`, `seed-spare-parts.js`, `bill-email.service.ts`, `seed.js`, `part-order.schema.ts`, `part-orders.service.ts`, `OffersService`, `booking.schema.ts`, `fix-spare-part-unit-prices.js`, `settlements.service.ts`, `cart.schema.ts`, `booking-change-history.ts`, `seed-services.js`, `seed-appliances.js`, `service-performance-summary.schema.ts`, `technician-auth.service.ts`, `seed-allowed-pincodes.ts`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **What connects `FIXXER_LOCKED`, `REPO`, `PM2N` to the rest of the system?**
  _34 weakly-connected nodes found - possible missing edges._
- **Should `AdminController` be split into smaller, more focused modules?**
  _Cohesion score 0.12436974789915967 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/common` connect `@nestjs/swagger` to `bookings.service.ts`, `BookingDocument`, `ops.module.ts`, `@nestjs/mongoose`, `serviceable-pincodes.module.ts`, `package.json`, `appliances.service.ts`, `app.module.ts`, `TechnicianEngineService`, `technician-schedule.ts`, `technician-auth.service.ts`, `jwt.strategy.ts`, `@nestjs/mongoose`, `leads.service.ts`, `technician-engine.ts`, `.create`, `admin.controller.ts`, `performance-summary.service.ts`, `dependencies`, `ShopProductType`, `GstBreakdownDto`, `technician-platform.module.ts`, `ShopSettingsService`, `technician-onboarding.controller.ts`, `gst.engine.ts`, `cart.service.ts`, `admin.service.ts`, `bill-email.service.ts`, `app.controller.ts`, `part-orders.service.ts`, `OffersService`, `technician-jobs.controller.ts`, `auth.controller.ts`, `@nestjs/schedule`, `settlements.service.ts`, `search.module.ts`, `technician-auth.service.ts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `bookings.service.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08456140350877193 - nodes in this community are weakly interconnected._
- **Why does `@nestjs/mongoose` connect `@nestjs/mongoose` to `bookings.service.ts`, `BookingDocument`, `ops.module.ts`, `@nestjs/mongoose`, `serviceable-pincodes.module.ts`, `package.json`, `appliances.service.ts`, `app.module.ts`, `technician-schedule.ts`, `technician-auth.service.ts`, `leads.service.ts`, `performance-summary.service.ts`, `dependencies`, `ShopProductType`, `technician-platform.module.ts`, `ShopSettingsService`, `gst.engine.ts`, `cart.service.ts`, `shop.spec.ts`, `bill-email.service.ts`, `part-order.schema.ts`, `part-orders.service.ts`, `OffersService`, `booking.schema.ts`, `settlements.service.ts`, `cart.schema.ts`, `service-performance-summary.schema.ts`, `technician-auth.service.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `BookingDocument` be split into smaller, more focused modules?**
  _Cohesion score 0.06390977443609022 - nodes in this community are weakly interconnected._